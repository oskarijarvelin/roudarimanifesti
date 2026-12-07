#!/usr/bin/env python3
"""Generoi PDF-pohjat templates/-kansion markdown-tiedostoista.

PDF:t ovat ensisijainen jaettava muoto; .md-tiedostot ovat lähdetiedostoja.
Ajaminen: pip install fpdf2 && python3 scripts/generate_pdfs.py

Kirjoittaa templates/<nimi>.pdf jokaisesta templates/<nimi>.md:stä,
jota uudempi PDF ei ole (ylikirjoittaa aina --force-vivulla).
"""

import re
import sys
from pathlib import Path

from fpdf import FPDF
from fpdf.fonts import FontFace

ACCENT = (180, 83, 9)        # tumma meripihka
TEXT = (40, 44, 52)
MUTED = (110, 118, 130)
LINE = (210, 214, 220)
QUOTE_BG = (253, 246, 233)   # vaalea meripihka
HEADER_BG = (245, 237, 224)

TITLE_SUFFIX = "Roudarimanifesti"

# Ei-latin1-merkkien korvaukset (ydinfontit eivät tue unicodea)
CHAR_MAP = {
    "☐": "[  ]",
    "☑": "[x]",
    "✕": "x",
    "→": "->",
    "—": "-",
    "–": "-",
    "−": "-",
    "“": '"',
    "”": '"',
    "’": "'",
    "‘": "'",
    "…": "...",
    "▼": "v",
}


def sanitize(s: str) -> str:
    for k, v in CHAR_MAP.items():
        s = s.replace(k, v)
    return s.encode("latin-1", "replace").decode("latin-1")


class TemplatePDF(FPDF):
    def __init__(self, source: str):
        super().__init__(format="A4")
        self.source = source
        self.set_margins(18, 18, 18)
        self.set_auto_page_break(True, 20)
        self.set_title(source)

    def footer(self):
        self.set_y(-14)
        self.set_font("helvetica", "", 7.5)
        self.set_text_color(*MUTED)
        self.cell(0, 5, f"{self.source}  ·  {TITLE_SUFFIX}", align="L")
        self.cell(0, 5, f"Sivu {self.page_no()}/{{nb}}", align="R")


def strip_md(s: str) -> str:
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    s = re.sub(r"\*(.+?)\*", r"\1", s)
    s = re.sub(r"`(.+?)`", r"\1", s)
    return s


def render(md_path: Path, out_path: Path) -> None:
    lines = md_path.read_text(encoding="utf-8").splitlines()
    pdf = TemplatePDF(out_path.name)
    pdf.add_page()
    pdf.set_text_color(*TEXT)

    i = 0
    first_h1_done = False
    while i < len(lines):
        line = lines[i]

        if not line.strip() or line.strip() == "---":
            i += 1
            continue

        # Otsikot
        m = re.match(r"^(#{1,3})\s+(.*)$", line)
        if m:
            level, text = len(m.group(1)), sanitize(strip_md(m.group(2)))
            if level == 1 and not first_h1_done:
                pdf.set_font("helvetica", "B", 19)
                pdf.set_text_color(*ACCENT)
                pdf.multi_cell(0, 8, text)
                pdf.set_text_color(*TEXT)
                pdf.ln(2)
                first_h1_done = True
            elif level == 1:
                pdf.set_font("helvetica", "B", 13)
                pdf.multi_cell(0, 6, text)
                pdf.ln(1)
            elif level == 2:
                pdf.ln(2)
                pdf.set_font("helvetica", "B", 12)
                pdf.multi_cell(0, 6, text)
                y = pdf.get_y()
                pdf.set_draw_color(*LINE)
                pdf.line(18, y, 192, y)
                pdf.ln(2)
            else:
                pdf.ln(1.5)
                pdf.set_font("helvetica", "B", 10.5)
                pdf.multi_cell(0, 5.5, text)
                pdf.ln(0.5)
            i += 1
            continue

        # Sitaatilaatikko (>)
        if line.lstrip().startswith(">"):
            quote = []
            while i < len(lines) and lines[i].lstrip().startswith(">"):
                quote.append(lines[i].lstrip()[1:].strip())
                i += 1
            text = sanitize(strip_md(" ".join(q for q in quote if q)))
            pdf.set_font("helvetica", "I", 9)
            pdf.set_fill_color(*QUOTE_BG)
            pdf.set_draw_color(*ACCENT)
            pdf.set_text_color(120, 66, 18)
            pdf.multi_cell(0, 5, text, border=0, fill=True, new_x="LMARGIN", new_y="NEXT")
            pdf.set_text_color(*TEXT)
            pdf.ln(2)
            continue

        # Taulukko
        if line.strip().startswith("|"):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
                    rows.append(cells)
                i += 1
            if rows:
                ncols = max(len(r) for r in rows)
                rows = [r + [""] * (ncols - len(r)) for r in rows]
                pdf.set_font("helvetica", "", 8.3)
                pdf.set_draw_color(*LINE)
                pdf.set_text_color(*TEXT)
                head_style = FontFace(emphasis="BOLD", fill_color=HEADER_BG, color=TEXT)
                with pdf.table(
                    col_widths=None,
                    text_align="LEFT",
                    line_height=4.8,
                    padding=1.4,
                    borders_layout="ALL",
                ) as table:
                    for ri, row in enumerate(rows):
                        tr = table.row()
                        if ri == 0:
                            tr.style = head_style
                        for cell in row:
                            tr.cell(sanitize(strip_md(cell)))
                pdf.ln(3)
            continue

        # Listat
        m = re.match(r"^(\s*)[-*]\s+(.*)$", line)
        if m:
            pdf.set_font("helvetica", "", 9.5)
            text = sanitize(strip_md(m.group(2)))
            x0 = 18 + min(len(m.group(1)) / 2, 8)
            pdf.set_x(x0)
            pdf.cell(5, 5, "-")
            pdf.multi_cell(0, 5, text, new_x="LMARGIN", new_y="NEXT")
            pdf.set_x(18)
            i += 1
            continue
        m = re.match(r"^(\s*)\d+\.\s+(.*)$", line)
        if m:
            pdf.set_font("helvetica", "", 9.5)
            text = sanitize(strip_md(m.group(2)))
            x0 = 18 + min(len(m.group(1)) / 2, 8)
            pdf.set_x(x0)
            pdf.multi_cell(0, 5, text, new_x="LMARGIN", new_y="NEXT")
            pdf.set_x(18)
            i += 1
            continue

        # Kappale (yhdistetään peräkkäiset rivit)
        para = [line]
        while (
            i + 1 < len(lines)
            and lines[i + 1].strip()
            and not re.match(r"^(#{1,3}\s|\||\s*[-*]\s|\s*\d+\.\s|>)", lines[i + 1])
            and lines[i + 1].strip() != "---"
        ):
            i += 1
            para.append(lines[i])
        text = sanitize(strip_md(" ".join(para)))
        pdf.set_font("helvetica", "", 9.5)
        pdf.multi_cell(0, 5, text, new_x="LMARGIN", new_y="NEXT")
        pdf.ln(1.5)
        i += 1

    pdf.output(out_path)


def main() -> int:
    templates = Path(__file__).resolve().parent.parent / "templates"
    force = "--force" in sys.argv
    generated = 0
    for md in sorted(templates.glob("*.md")):
        pdf_path = md.with_suffix(".pdf")
        if pdf_path.exists() and pdf_path.stat().st_mtime >= md.stat().st_mtime and not force:
            print(f"OHITETAAN (ajantasalla): {pdf_path.name}")
            continue
        render(md, pdf_path)
        print(f"LUOTU: {pdf_path.name}")
        generated += 1
    if generated == 0:
        print("Kaikki PDF:t ajantasalla.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
