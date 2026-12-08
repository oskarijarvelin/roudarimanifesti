#!/usr/bin/env python3
"""Yhdistää toimijan käsikirjan ja pohjat yhdeksi työkalupakki-PDF:ksi.

Ajaminen: pip install fpdf2 pypdf && python3 scripts/generate_toolkit.py
Tulokseen: templates/tyokalupakki.pdf (kansilehti + sisällys + osat).
"""

import sys
from pathlib import Path

from fpdf import FPDF
from pypdf import PdfReader, PdfWriter

sys.path.insert(0, str(Path(__file__).parent))
from generate_pdfs import ACCENT, DARK, LINE, MUTED, TEXT, sanitize

TEMPLATES = Path(__file__).resolve().parent.parent / "templates"
OUT = TEMPLATES / "tyokalupakki.pdf"

PARTS = [
    ("Osa 1 — Toimijan käsikirja", "Käyttöönotto 90 päivässä, vuosikello ja roolivastuut", [
        "toimijan-kasikirja",
    ]),
    ("Osa 2 — Työskentelyn pohjat", "Sopimukset, työaika, turvallisuus, häirintä, ketjun vastuu ja raportointi", [
        "tyosopimusmalli",
        "keikkasopimusmalli",
        "toimeksiantosopimusmalli",
        "tyoaikakirjanpito",
        "talkooselvitys",
        "hyvinvointikysely",
        "hairintaohje",
        "riskienarviointi",
        "helleohje",
        "alihankintaliite",
        "vuosiraporttipohja",
    ]),
    ("Osa 3 — Viestinnän pohjat", "Valmiit viestit tekijöille ja kumppaneille", [
        "perehdytysviesti",
        "keikkavahvistus-liite",
        "kumppanikirje",
        "oikeusheet",
    ]),
]


def build_front_matter(start_pages: list[tuple[str, str, int]]) -> bytes:
    pdf = FPDF(format="A4")
    pdf.set_margins(18, 18, 18)
    pdf.set_auto_page_break(True, 20)

    # Kansilehti
    pdf.add_page()
    pdf.set_fill_color(*DARK)
    pdf.rect(0, 0, 210, 297, "F")
    pdf.set_fill_color(*ACCENT)
    pdf.rect(0, 118, 210, 1.4, "F")
    pdf.set_y(60)
    pdf.set_x(18)
    from generate_pdfs import draw_logo
    draw_logo(pdf, 18, 59, h=5.4, dark=False)
    pdf.set_y(78)
    pdf.set_x(18)
    pdf.set_font("helvetica", "B", 30)
    pdf.set_text_color(255, 255, 255)
    pdf.multi_cell(170, 12, "Toimijan\ntyökalupakki")
    pdf.set_y(126)
    pdf.set_x(18)
    pdf.set_font("helvetica", "I", 12)
    pdf.set_text_color(235, 232, 226)
    pdf.multi_cell(170, 6.5, "Reilumpi huominen tehdään yhdessä tänään.")
    pdf.set_y(150)
    pdf.set_x(18)
    pdf.set_font("helvetica", "", 9.5)
    pdf.set_text_color(160, 166, 175)
    pdf.multi_cell(
        150, 5,
        "Käsikirja manifestin käyttöönottoon sekä täytettävät pohjat"
        " sopimuksista, työajasta, turvallisuudesta ja viestinnästä."
        " Tulosta, kopioi tai täytä suoraan.",
    )
    pdf.set_y(265)
    pdf.set_x(18)
    pdf.set_font("helvetica", "", 8.5)
    pdf.cell(0, 5, "roudarimanifesti · cc by 4.0")

    # Sisällysluettelo
    pdf.add_page()
    pdf.set_y(22)
    pdf.set_x(18)
    pdf.set_font("helvetica", "B", 20)
    pdf.set_text_color(*ACCENT)
    pdf.cell(0, 9, "Sisällys")
    pdf.ln(14)

    for part_title, part_desc, files in PARTS:
        pdf.set_font("helvetica", "B", 11.5)
        pdf.set_text_color(*TEXT)
        pdf.cell(0, 7, sanitize(part_title))
        pdf.ln(7)
        pdf.set_font("helvetica", "I", 8.8)
        pdf.set_text_color(*MUTED)
        pdf.cell(0, 5, sanitize(part_desc))
        pdf.ln(8)

        pdf.set_font("helvetica", "", 10)
        pdf.set_text_color(*TEXT)
        for name in files:
            title = next(t for t, n, p in start_pages if n == name)
            page = next(p for t, n, p in start_pages if n == name)
            label = sanitize(title)
            page_str = str(page)
            pdf.set_x(22)
            pdf.cell(0, 6.5, label)
            pdf.set_x(22)
            w = pdf.get_string_width(label) + 4
            pdf.set_draw_color(*LINE)
            pdf.set_line_width(0.2)
            from_y = pdf.get_y() + 4.4
            pdf.line(22 + w, from_y, 186 - pdf.get_string_width(page_str) - 2, from_y)
            pdf.set_x(186 - pdf.get_string_width(page_str))
            pdf.cell(pdf.get_string_width(page_str) + 2, 6.5, page_str, align="R")
            pdf.ln(6.5)
        pdf.ln(3)

    pdf.set_y(-25)
    pdf.set_x(18)
    pdf.set_font("helvetica", "I", 8.5)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(0, 4.5,
        "Pohjat ovat lisensoitu CC BY 4.0 -lisenssillä. Sopimus- ja verokohdat on tarkistettava"
        " sovellettavan työehtosopimuksen mukaan; pohjat eivät ole oikeudellinen neuvonta.")

    return bytes(pdf.output())


def main() -> int:
    writer = PdfWriter()
    start_pages = []
    page_cursor = 1

    # Otsikot tiedostoista (ensimmäinen otsikkorivi) + aloitussivut
    titles = []
    for _, _, files in PARTS:
        for name in files:
            first_line = (TEMPLATES / f"{name}.md").read_text(encoding="utf-8").splitlines()[0]
            titles.append((first_line.lstrip("# ").strip(), name))

    counts = [len(PdfReader(TEMPLATES / f"{n}.pdf").pages) for _, n in titles]
    front_pages = 2
    cursor = front_pages
    for (title, name), count in zip(titles, counts):
        start_pages.append((title, name, cursor))
        cursor += count

    front = build_front_matter(start_pages)
    writer.append(PdfReader(__import__("io").BytesIO(front)))

    for (_, name), count in zip(titles, counts):
        writer.append(PdfReader(TEMPLATES / f"{name}.pdf"))

    with OUT.open("wb") as f:
        writer.write(f)
    print(f"LUOTU: {OUT.name} ({cursor - 1} sivua)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
