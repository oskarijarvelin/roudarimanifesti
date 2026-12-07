#!/usr/bin/env python3
"""Validoi ALLEKIRJOITTANEET.md-tiedoston allekirjoitustaulukon.

Tarkistaa:
  - taulukon otsikko ja erotinrivi ovat oikein
  - rivillä on tasan neljä saraketta (logo | toimija | vastuuhenkilö | päivä)
  - logo on vapaaehtoinen
  - toimija ja vastuuhenkilö eivät ole tyhjiä
  - päivämäärä on muodossa VVVV-KK-PP
  - toimijan nimi ei esiinny kahta kertaa
  - tyhjät paikkamerkkirivit ohitetaan huomautuksella

Käyttö: validate_signatories.py [polku]   (oletus: ALLEKIRJOITTANEET.md)
Poistuukoodi 0 = ok, 1 = virhe.
"""

import re
import sys
from pathlib import Path

DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
HEADER = ["logo", "toimija", "vastuuhenkilö", "liittymispäivä"]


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
    if not re.match(r"^\|(\s*:?-+:?\s*\|){4}$", sep.strip()):
        print("VIRHE: taulukolta puuttuu erotinrivi (| --- | --- | --- | --- |) otsikon alta")
        return 1

    seen: dict[str, int] = {}
    errors: list[str] = []
    notes: list[str] = []
    count = 0

    for n, line in enumerate(lines[header_idx + 2:], start=header_idx + 3):
        if not line.strip().startswith("|"):
            continue
        cells = parse_row(line)
        if len(cells) != 4:
            errors.append(f"rivi {n}: odotettiin 4 saraketta, löytyi {len(cells)}: {line.strip()}")
            continue
        _logo, org, person, date = cells
        if not org and not person and not date and not _logo:
            notes.append(f"rivi {n}: tyhjä paikkamerkkirivi ohitettu")
            continue
        if not org:
            errors.append(f"rivi {n}: toimija puuttuu")
        if not person:
            errors.append(f"rivi {n}: vastuuhenkilö puuttuu ({org or '?'})")
        if not date:
            errors.append(f"rivi {n}: liittymispäivä puuttuu ({org or '?'})")
        elif not DATE_RE.match(date):
            errors.append(f"rivi {n}: päivämäärän pitää olla muodossa VVVV-KK-PP, oli '{date}'")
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
