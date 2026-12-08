#!/usr/bin/env python3
"""Koostaa luonnoksen manifestin vuosikatsauksesta.

Lähteet:
  ALLEKIRJOITTANEET.md   allekirjoittajat, liittymispäivät, versiot ja poistot
  VUOSIRAPORTIT.md       ylläpitäjälle ilmoitetut vuosiraportit
  data/ydinmittarit.csv  allekirjoittajien julkaisemat ydinmittarit (ylläpitäjä kirjaa)

Käyttö:
  python3 scripts/vuosikatsaus.py VUOSI     tulostaa katsauksen markdownina
  python3 scripts/vuosikatsaus.py --check   tarkistaa ydinmittarit.csv:n muodon (CI)

Raportointiaste lasketaan allekirjoittajista, jotka liittyivät viimeistään
raportointivuoden 30.6., koska myöhemmin liittyneillä ei ole täyttä vuotta raportoitavana.
"""

import csv
import re
import statistics
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "data" / "ydinmittarit.csv"

# (sarake, selite, onko prosentti)
METRICS = [
    ("sopimuskattavuus_pct", "Kirjallinen sopimus tai toimeksianto ennen työn alkua (%)", True),
    ("lepopoikkeamat_kpl", "Lepoaikapoikkeamat (kpl)", False),
    ("ylityosuostumus_pct", "Dokumentoitu ylityösuostumus (%)", True),
    ("kyselyn_vastausaste_pct", "Työhyvinvointikyselyn vastausaste (%)", True),
    ("ilmoitukset_kpl", "Palautteet ja häirintäilmoitukset (kpl)", False),
    ("tapaturmat_kpl", "Työtapaturmat ja läheltä piti -tilanteet (kpl)", False),
    ("talkootunnit_ydinrooleissa", "Talkootunnit ydinrooleissa (h)", False),
    ("maksuaika_keskim_pv", "Freelancereiden laskujen maksuaika, keskimäärin (pv)", False),
]
HEADER = ["toimija", "vuosi"] + [m[0] for m in METRICS]


def md_table(path: Path, first_col: str) -> list[dict]:
    """Lukee markdown-taulukon, jonka ensimmäinen sarake on first_col. Tyhjät rivit ohitetaan."""
    rows, header, inside = [], None, False
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip().startswith("|"):
            if inside:
                break
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if header is None:
            if cells and cells[0].lower() == first_col.lower():
                header, inside = [c.lower() for c in cells], True
            continue
        if all(set(c) <= set("-: ") for c in cells):
            continue
        if not any(cells):
            continue
        rows.append(dict(zip(header, cells)))
    return rows


def removals(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    part = text.split("## Listalta poistetut", 1)[1] if "## Listalta poistetut" in text else ""
    return [l[2:].strip() for l in part.splitlines() if l.startswith("- ") and l.strip() != "- Ei poistoja."]


def number(value: str):
    value = value.strip().replace(",", ".").replace(" ", "").replace(" ", "")
    if value == "":
        return None
    return float(value)


def read_metrics() -> tuple[list[dict], list[str]]:
    errors, rows = [], []
    with CSV_PATH.open(encoding="utf-8", newline="") as f:
        reader = csv.reader(f, delimiter=";")
        header = next(reader, None)
        if header != HEADER:
            return [], [f"{CSV_PATH.name}: otsikkorivin pitää olla {';'.join(HEADER)}"]
        seen = set()
        for n, cells in enumerate(reader, start=2):
            if not any(c.strip() for c in cells):
                continue
            if len(cells) != len(HEADER):
                errors.append(f"rivi {n}: {len(cells)} saraketta, odotettiin {len(HEADER)}")
                continue
            row = dict(zip(HEADER, cells))
            if not row["toimija"].strip():
                errors.append(f"rivi {n}: toimija puuttuu")
            if not re.fullmatch(r"\d{4}", row["vuosi"].strip()):
                errors.append(f"rivi {n}: vuosi ei ole muotoa VVVV")
            key = (row["toimija"].strip(), row["vuosi"].strip())
            if key in seen:
                errors.append(f"rivi {n}: {key[0]} {key[1]} on jo kirjattu")
            seen.add(key)
            for col, _, pct in METRICS:
                try:
                    v = number(row[col])
                except ValueError:
                    errors.append(f"rivi {n}: {col} ei ole luku ({row[col]!r})")
                    continue
                if v is not None and (v < 0 or (pct and v > 100)):
                    errors.append(f"rivi {n}: {col} on sallitun välin ulkopuolella ({row[col]})")
                row[col] = v
            rows.append(row)
    return rows, errors


def fmt(v) -> str:
    if v is None:
        return "–"
    return (f"{v:.1f}" if v % 1 else f"{v:.0f}").replace(".", ",")


def summary(rows: list[dict], col: str):
    vals = [r[col] for r in rows if r[col] is not None]
    if not vals:
        return None
    return len(vals), statistics.median(vals), min(vals), max(vals)


def review(year: int) -> str:
    sigs = md_table(ROOT / "ALLEKIRJOITTANEET.md", "Logo")
    sigs = [s for s in sigs if s.get("toimija")]
    joined = [s for s in sigs if s.get("liittymispäivä", "") <= f"{year}-12-31"]
    eligible = [s for s in sigs if s.get("liittymispäivä", "") <= f"{year}-06-30"]
    new = [s for s in joined if s.get("liittymispäivä", "").startswith(str(year))]
    reports = [r for r in md_table(ROOT / "VUOSIRAPORTIT.md", "Toimija") if r.get("toimija") and r.get("vuosi") == str(year)]
    reported = {r["toimija"] for r in reports}
    eligible_reported = [s for s in eligible if s["toimija"] in reported]
    metrics, errors = read_metrics()
    if errors:
        raise SystemExit("ydinmittarit.csv virheellinen:\n" + "\n".join(errors))
    this = [r for r in metrics if r["vuosi"] == str(year)]
    prev = [r for r in metrics if r["vuosi"] == str(year - 1)]

    versions: dict[str, int] = {}
    for s in joined:
        versions[s.get("versio", "?")] = versions.get(s.get("versio", "?"), 0) + 1
    out = [
        f"# Roudarimanifestin vuosikatsaus {year}",
        "",
        f"*Luonnos, koostettu {date.today().isoformat()} komennolla `python3 scripts/vuosikatsaus.py {year}`. "
        "Täydennä tekijäkyselyn tulokset ja havainnot ennen julkaisua.*",
        "",
        "## Allekirjoittajat",
        "",
        f"- Allekirjoittajia vuoden lopussa: **{len(joined)}**, joista uusia vuonna {year}: {len(new)}",
        "- Versioittain: " + (", ".join(f"{v}: {n}" for v, n in sorted(versions.items())) or "–"),
        f"- Listalta poistettuja (kaikkiaan): {len(removals(ROOT / 'ALLEKIRJOITTANEET.md'))}",
        "",
        "## Vuosiraportit",
        "",
        f"- Ilmoitettuja vuosiraportteja vuodelta {year}: **{len(reports)}**",
    ]
    if eligible:
        pct = 100 * len(eligible_reported) / len(eligible)
        out.append(f"- Raportointiaste: {len(eligible_reported)}/{len(eligible)} ({fmt(round(pct))} %) "
                   f"allekirjoittajista, jotka liittyivät viimeistään {year}-06-30 (tavoite vähintään 50 %)")
    else:
        out.append(f"- Raportointiastetta ei lasketa: kukaan ei ollut allekirjoittanut viimeistään {year}-06-30.")
    out += [
        "",
        "## Ydinmittarit",
        "",
        f"Allekirjoittajien julkaisemista vuositiivistelmistä kirjatut luvut (data/ydinmittarit.csv), {len(this)} toimijaa. "
        "Mediaani kertoo tyypillisen tason; yksittäisiä toimijoita ei verrata keskenään.",
        "",
        "| Mittari | Vastanneita | Mediaani | Vaihteluväli | Mediaani edellisenä vuonna |",
        "| --- | --- | --- | --- | --- |",
    ]
    for col, label, _ in METRICS:
        s, p = summary(this, col), summary(prev, col)
        if s:
            out.append(f"| {label} | {s[0]} | {fmt(s[1])} | {fmt(s[2])}–{fmt(s[3])} | {fmt(p[1]) if p else '–'} |")
        else:
            out.append(f"| {label} | 0 | – | – | {fmt(p[1]) if p else '–'} |")
    out += [
        "",
        "## Tekijäkysely",
        "",
        "Täydennä kyselyn tulokset tiedostosta VAIKUTTAVUUS.md: vastaajamäärä ja muutos edelliseen kierrokseen keskeisissä kysymyksissä.",
        "",
        "## Havainnot ja päivityskierroksen ehdotukset",
        "",
        "- Mitkä tavoitetason käytännöt täyttävät perustasoon nostamisen ehdot (HALLINTO.md, vuosittainen päivityskierros)?",
        "- Missä sitoumuksissa raportit tai tekijäkysely näyttävät suurimmat puutteet?",
        "",
    ]
    return "\n".join(out)


def main() -> int:
    if len(sys.argv) == 2 and sys.argv[1] == "--check":
        rows, errors = read_metrics()
        for e in errors:
            print("VIRHE: " + e)
        if errors:
            return 1
        print(f"ydinmittarit.csv ok: {len(rows)} riviä")
        return 0
    if len(sys.argv) == 2 and re.fullmatch(r"\d{4}", sys.argv[1]):
        print(review(int(sys.argv[1])))
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())
