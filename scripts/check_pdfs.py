#!/usr/bin/env python3
"""Tarkistaa, että templates/-kansion PDF:t vastaavat markdown-lähteitään.

PDF:t generoidaan uudelleen väliaikaiseen kansioon ja niiden tekstisisältöä
verrataan repositorioon tallennettuihin PDF:iin. Tavuvertailu ei toimi, koska
PDF:ään tallentuu luontiaika.

Tarkistaa myös, että jokaiselle markdown-pohjalle on PDF ja että
työkalupakki-PDF sisältää ajantasaiset pohjat.

Käyttö: pip install fpdf2 pypdf && python3 scripts/check_pdfs.py
Poistuukoodi 0 = ok, 1 = PDF:t pitää generoida uudelleen.
"""

import sys
import tempfile
from pathlib import Path

from pypdf import PdfReader

sys.path.insert(0, str(Path(__file__).resolve().parent))
import generate_pdfs  # noqa: E402
import generate_toolkit  # noqa: E402

TEMPLATES = Path(__file__).resolve().parent.parent / "templates"


def pdf_text(path: Path) -> list[str]:
    return [(page.extract_text() or "").strip() for page in PdfReader(path).pages]


def main() -> int:
    problems: list[str] = []
    with tempfile.TemporaryDirectory() as tmp:
        tmpdir = Path(tmp)
        for md in sorted(TEMPLATES.glob("*.md")):
            committed = md.with_suffix(".pdf")
            if not committed.exists():
                problems.append(f"{committed.name} puuttuu")
                continue
            fresh = tmpdir / committed.name
            generate_pdfs.render(md, fresh)
            if pdf_text(fresh) != pdf_text(committed):
                problems.append(f"{committed.name} ei vastaa lähdettä {md.name}")

        toolkit = generate_toolkit.OUT
        generate_toolkit.OUT = tmpdir / toolkit.name
        try:
            generate_toolkit.main()
        finally:
            generate_toolkit.OUT = toolkit
        if pdf_text(tmpdir / toolkit.name) != pdf_text(toolkit):
            problems.append(f"{toolkit.name} ei vastaa pohjia")

    for p in problems:
        print(f"VIRHE: {p}")
    if problems:
        print("\nGeneroi PDF:t: python3 scripts/generate_pdfs.py --force && python3 scripts/generate_toolkit.py")
        return 1
    print("PDF:t vastaavat lähteitään.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
