#!/usr/bin/env python3
"""Validoi ALLEKIRJOITTANEET.md-tiedoston allekirjoitustaulukon.

Tarkistaa:
  - taulukon otsikko ja erotinrivi ovat oikein
  - rivillä on tasan viisi saraketta (logo | toimija | vastuurooli | päivä | versio)
  - logo on vapaaehtoinen; jos annettu, se on <img src="https://..."> tai
    <img src="logot/tiedosto.svg">, ja paikallinen tiedosto on olemassa
  - toimija ja vastuurooli eivät ole tyhjiä
  - päivämäärä on todellinen päivä muodossa VVVV-KK-PP eikä tulevaisuudessa
  - versio on julkaistu manifestin versio (CHANGELOG.md)
  - toimijan nimi ei esiinny kahta kertaa
  - tyhjät paikkamerkkirivit ohitetaan huomautuksella

Käyttö: validate_signatories.py [polku]   (oletus: ALLEKIRJOITTANEET.md)
Poistuukoodi 0 = ok, 1 = virhe.
"""

import re
import sys
from datetime import date, timedelta
from pathlib import Path

DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
LOGO_RE = re.compile(r'^<img src="(https://[^"\s]+|logot/[a-z0-9][a-z0-9._-]*\.(?:svg|png|jpg|jpeg|webp))"[^<>]*>$')
HEADER = ["logo", "toimija", "vastuurooli", "liittymispäivä", "versio"]
NCOLS = len(HEADER)


def published_versions(changelog: Path) -> set[str]:
    if not changelog.exists():
        return set()
    return set(re.findall(r"^## (\d+\.\d+)\b", changelog.read_text(encoding="utf-8"), re.M))


def parse_row(line: str) -> list[str]:
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    return cells


def main() -> int:
    path = Path(sys.argv[1] if len(sys.argv) > 1 else "ALLEKIRJOITTANEET.md")
    if not path.exists():
        print(f"VIRHE: {path} ei löydy")
        return 1

    lines = path.read_text(encoding="utf-8").splitlines()
    header_idx = None
    for i, line in enumerate(lines):
        if line.strip().startswith("|"):
            cells = [c.strip().lower() for c in parse_row(line)]
            if cells == HEADER:
                header_idx = i
                break
    if header_idx is None:
        print(f"VIRHE: taulukon otsikkoa {' | '.join(HEADER)} ei löydy {path}:sta")
        return 1

    # Erotinrivi heti otsikon jälkeen
    sep = lines[header_idx + 1] if header_idx + 1 < len(lines) else ""
    if not re.match(r"^\|(\s*:?-+:?\s*\|){%d}$" % NCOLS, sep.strip()):
        print("VIRHE: taulukolta puuttuu erotinrivi (| --- | --- | --- | --- | --- |) otsikon alta")
        return 1

    versions = published_versions(path.parent / "CHANGELOG.md")
    # Päivämäärä saa olla enintään vuorokauden edellä (aikavyöhykkeet).
    latest_allowed = date.today() + timedelta(days=1)

    seen: dict[str, int] = {}
    errors: list[str] = []
    notes: list[str] = []
    count = 0

    for n, line in enumerate(lines[header_idx + 2:], start=header_idx + 3):
        if not line.strip().startswith("|"):
            break  # taulukko päättyy ensimmäiseen ei-taulukkoriviin
        cells = parse_row(line)
        if len(cells) != NCOLS:
            errors.append(f"rivi {n}: odotettiin {NCOLS} saraketta, löytyi {len(cells)}: {line.strip()}")
            continue
        logo, org, role, joined, version = cells
        if not any(cells):
            notes.append(f"rivi {n}: tyhjä paikkamerkkirivi ohitettu")
            continue
        if not org:
            errors.append(f"rivi {n}: toimija puuttuu")
        if not role:
            errors.append(f"rivi {n}: vastuurooli puuttuu ({org or '?'})")
        m = LOGO_RE.match(logo) if logo else None
        if logo and not m:
            errors.append(f'rivi {n}: logon pitää olla muotoa <img src="logot/nimi.svg" height="28" alt="Nimi"> tai https-osoite ({org or "?"})')
        elif m and m.group(1).startswith("logot/") and not (path.parent / m.group(1)).exists():
            errors.append(f"rivi {n}: logotiedostoa {m.group(1)} ei löydy ({org or '?'})")
        if not joined:
            errors.append(f"rivi {n}: liittymispäivä puuttuu ({org or '?'})")
        elif not DATE_RE.match(joined):
            errors.append(f"rivi {n}: päivämäärän pitää olla muodossa VVVV-KK-PP, oli '{joined}'")
        else:
            try:
                d = date.fromisoformat(joined)
            except ValueError:
                errors.append(f"rivi {n}: päivämäärää '{joined}' ei ole olemassa")
            else:
                if d > latest_allowed:
                    errors.append(f"rivi {n}: liittymispäivä '{joined}' on tulevaisuudessa")
        if not version:
            errors.append(f"rivi {n}: manifestin versio puuttuu ({org or '?'})")
        elif versions and version not in versions:
            errors.append(f"rivi {n}: versiota '{version}' ei löydy CHANGELOG.md:stä (julkaistut: {', '.join(sorted(versions))})")
        if org:
            key = org.lower()
            if key in seen:
                errors.append(f"rivi {n}: toimija '{org}' on jo listalla (rivi {seen[key]})")
            else:
                seen[key] = n
        count += 1

    for note in notes:
        print(f"HUOM: {note}")
    for err in errors:
        print(f"VIRHE: {err}")
    if errors:
        print(f"\nTarkistus epäonnistui: {len(errors)} virhettä.")
        return 1

    print(f"Tarkistus ok: {count} allekirjoitusta.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
