#!/usr/bin/env python3
"""Generoi PDF-pohjat templates/-kansion markdown-tiedostoista.

PDF:t ovat ensisijainen jaettava muoto; .md-tiedostot ovat lähdetiedostoja.
Ajaminen: pip install fpdf2 && python3 scripts/generate_pdfs.py

Piirteet:
  - kansibanneri manifestin brändillä
  - hakasulkeissa olevat täydennyskohdat ([pvm], [nimi...]) renderöityvät
    alleviivatuiksi täyttökentiksi
  - listojen ☐ piirretään oikeina valintaruutuina
  - taulukoissa kirjoitustilaa, allekirjoitusrivit korkeampia
  - allekirjoittamattomat muutokset ohitetaan (ajantasalla -tarkistus),
    --force pakottaa uudelleengeneroinnin
"""

import re
import sys
from pathlib import Path

from fpdf import FPDF
from fpdf.fonts import FontFace

ACCENT = (180, 83, 9)        # meripihka
DARK = (28, 32, 38)          # kansibanneri
TEXT = (38, 43, 50)
MUTED = (108, 116, 128)
LINE = (216, 220, 226)
QUOTE_BG = (253, 246, 233)
QUOTE_TEXT = (122, 68, 16)
HEADER_BG = (247, 240, 229)

TITLE_SUFFIX = "Roudarimanifesti"
# Kieliversiot tunnistetaan tiedostonimen päätteestä (esim. oikeusheet-sv.md).
PAGE_LABEL = {"fi": "Sivu", "sv": "Sida", "en": "Page"}


def lang_of(name: str) -> str:
    m = re.search(r"-(sv|en)\.(md|pdf)$", name)
    return m.group(1) if m else "fi"

# Ei-latin1-merkkien korvaukset (ydinfontit eivät tue unicodea)
CHAR_MAP = {
    "⚠️": "(!)",
    "⚠": "(!)",
    "️": "",  # variation selector
    "€": "EUR",
    "☑": "[x]",
    "☐": "( )",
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


def fillable(s: str) -> str:
    """Muuttaa täydennyskohdat realistisiksi kirjoituskentiksi (fpdf2-markdown).

    [vihje]  -> alleviivattu kenttä, jossa vihje + kirjoitustilaa (~3 cm)
    ___      -> tyhjä alleviivattu kenttä (~3 cm)
    """
    def repl(m):
        hint = m.group(1)
        # Kenttä vihjeineen: noin 26 merkin kokonaisleveys, vihje + tilaa kirjoittaa
        pad = 0 if len(hint) >= 26 else max(6, 26 - len(hint))
        tail = (" " + "\u00a0" * pad) if pad else ""
        return "-- " + hint + tail + " --"
    s = re.sub(r"\[([^\]\n]{1,60})\]", repl, s)
    s = re.sub(r"_{3,}", "--" + "\u00a0" * 30 + "--", s)
    return s


def strip_md(s: str) -> str:
    """Poistaa inline-koodimerkit ja muuntaa *kursiivin* fpdf2-markdownin
    muotoon __kursiivi__; **bold** jää fpdf2-markdownille sellaisenaan."""
    s = re.sub(r"`(.+?)`", r"\1", s)
    s = re.sub(r"(?<![*\w])\*(?![*\s])([^*\n]+?)(?<![*\s])\*(?![*\w])", r"__\1__", s)
    return s


class TemplatePDF(FPDF):
    def __init__(self, source: str):
        super().__init__(format="A4")
        self.source = source
        self.set_margins(18, 18, 18)
        self.set_auto_page_break(True, 20)
        self.set_title(source)
        self.lang = lang_of(source)

    def footer(self):
        self.set_y(-15)
        self.set_draw_color(*LINE)
        self.set_line_width(0.2)
        self.line(18, self.get_y(), 192, self.get_y())
        draw_logo(self, 18, self.get_y() + 2.2, dark=True)
        self.set_y(-10)
        self.set_font("helvetica", "", 7.5)
        self.set_text_color(*MUTED)
        self.cell(0, 4.5, f"{PAGE_LABEL[self.lang]} {self.page_no()}/{{nb}}", align="R")


def draw_logo(pdf: FPDF, x: float, y: float, h: float = 4.6, dark: bool = True) -> None:
    """Roudarimanifestin logo: puhdas typografinen sanamerkki (ks. assets/logo.svg).

    dark=True  -> vaalea tausta: ROUDARI meripihkana, MANIFESTI tummana
    dark=False -> tumma tausta: ROUDARI meripihkana, MANIFESTI valkoisena
    """
    second = TEXT if dark else (255, 255, 255)
    pdf.set_font("helvetica", "B", h * 1.55)
    pdf.set_xy(x, y - 0.35)
    pdf.set_text_color(*ACCENT)
    pdf.cell(0, h + 0.7, "ROUDARI", align="L")
    pdf.set_x(x + pdf.get_string_width("ROUDARI"))
    pdf.set_text_color(*second)
    pdf.cell(0, h + 0.7, "MANIFESTI", align="L")


def draw_band(pdf: TemplatePDF, title: str) -> None:
    """Kansibanneri: tumma palkki, pieni seliteteksti, valkoinen otsikko."""
    title = sanitize(strip_md(title))
    pdf.set_text_color(255, 255, 255)
    draw_logo(pdf, 18, 9.5, dark=False)

    pdf.set_font("helvetica", "B", 16.5)
    title_h = pdf.multi_cell(174, 7, title, dry_run=True, output="HEIGHT")
    band_h = 15 + title_h + 7
    pdf.set_fill_color(*DARK)
    pdf.rect(0, 0, 210, band_h, "F")
    pdf.set_fill_color(*ACCENT)
    pdf.rect(0, band_h, 210, 1.2, "F")

    pdf.set_y(15)
    pdf.set_x(18)
    pdf.set_text_color(255, 255, 255)
    pdf.multi_cell(174, 7, title)
    pdf.set_y(band_h + 9)
    pdf.set_text_color(*TEXT)


def peek_block(lines: list[str], i: int) -> tuple[str, int]:
    """Palauttaa (tyyppi, arvioitu korkeus mm) seuraavasta sisältölohkosta."""
    j = i
    while j < len(lines) and (not lines[j].strip() or lines[j].strip() == "---"):
        j += 1
    if j >= len(lines):
        return ("none", 0)
    line = lines[j]
    if line.strip().startswith("|"):
        rows = 0
        while j < len(lines) and lines[j].strip().startswith("|"):
            if not all(re.fullmatch(r":?-{3,}:?", c.strip()) for c in [x.strip() for x in lines[j].strip().strip("|").split("|")]):
                rows += 1
            j += 1
        return ("table", rows)
    if line.lstrip().startswith(">"):
        n = 0
        while j < len(lines) and lines[j].lstrip().startswith(">"):
            n += 1
            j += 1
        return ("quote", n * 5 + 8)
    return ("other", 0)


def render(md_path: Path, out_path: Path) -> None:
    lines = md_path.read_text(encoding="utf-8").splitlines()
    pdf = TemplatePDF(out_path.name)
    pdf.add_page()

    i = 0
    title_done = False
    while i < len(lines):
        line = lines[i]

        if not line.strip() or line.strip() == "---":
            i += 1
            continue

        # Otsikot
        m = re.match(r"^(#{1,3})\s+(.*)$", line)
        if m:
            level, text = len(m.group(1)), sanitize(strip_md(m.group(2)))
            # Otsikko ei jää yksin sivun pohjalle: varataan tila myös
            # seuraavan lohkon alulle (taulukon otsikkorivi + 2 riviä)
            nbt, nbrows = peek_block(lines, i + 1)
            # Taulukko siirretään ehyenä seuraavalle sivulle (est < 240),
            # joten otsikon on mauduttava sen kanssa samalle sivulle
            table_need = min(nbrows * 10 + 10, 200) if nbt == "table" else 0
            if level == 1:
                need = 25
            elif level == 2:
                need = 30 + table_need
            else:
                need = 22 + table_need
            if pdf.will_page_break(need):
                pdf.add_page()
            if level == 1 and not title_done:
                draw_band(pdf, m.group(2))
                title_done = True
            elif level == 1:
                pdf.ln(3)
                pdf.set_font("helvetica", "B", 13)
                pdf.set_text_color(*ACCENT)
                pdf.multi_cell(0, 6.5, text)
                pdf.set_text_color(*TEXT)
                pdf.ln(1)
            elif level == 2:
                pdf.ln(3.5)
                pdf.set_font("helvetica", "B", 11.5)
                pdf.set_text_color(*ACCENT)
                pdf.multi_cell(0, 6, text)
                pdf.set_text_color(*TEXT)
                y = pdf.get_y() + 1
                pdf.set_fill_color(*ACCENT)
                pdf.rect(18, y + 0.4, 14, 0.9, "F")
                pdf.ln(3.2)
            else:
                pdf.ln(2)
                pdf.set_font("helvetica", "B", 10)
                pdf.multi_cell(0, 5.5, text)
                pdf.ln(0.5)
            i += 1
            continue

        # Sitaatilaatikko (>) vasemmalla aksenttipalkilla
        if line.lstrip().startswith(">"):
            quote = []
            while i < len(lines) and lines[i].lstrip().startswith(">"):
                quote.append(lines[i].lstrip()[1:].strip())
                i += 1
            text = sanitize(fillable(strip_md(" ".join(q for q in quote if q))))
            pdf.set_font("helvetica", "I", 8.8)
            qh = pdf.multi_cell(0, 4.8, text, dry_run=True, output="HEIGHT")
            if pdf.will_page_break(qh + 10):
                pdf.add_page()
            y0 = pdf.get_y()
            pdf.set_fill_color(*QUOTE_BG)
            pdf.rect(18, y0 - 2.5, 174, qh + 5, "F")
            pdf.set_fill_color(*ACCENT)
            pdf.rect(18, y0 - 2.5, 1.1, qh + 5, "F")
            pdf.set_xy(22, y0)
            pdf.set_text_color(*QUOTE_TEXT)
            pdf.multi_cell(166, 4.8, text, markdown=True)
            pdf.set_text_color(*TEXT)
            pdf.ln(3)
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
                # Tyhjä otsikkorivi (| | |) pudotetaan pois
                if rows and all(not c for c in rows[0]):
                    rows = rows[1:]
                ncols = max(len(r) for r in rows)
                rows = [r + [""] * (ncols - len(r)) for r in rows]
                # Allekirjoitusrivit saavat kirjoitustilaa
                rows = [
                    [c + "\n\n" if re.search(r"allekirjoitus", c, re.I) else c for c in r]
                    for r in rows
                ]
                pdf.set_font("helvetica", "", 7.6 if len(rows) >= 10 else 8.6)
                pdf.set_draw_color(*LINE)
                pdf.set_line_width(0.2)
                pdf.set_text_color(*TEXT)
                pdf.set_fill_color(255, 255, 255)
                # Iso taulukko (ruudukko) renderöidään kompaktisti;
                # taulukko ei ala ilman tilaa otsikkoriville + kahdelle riville,
                # kokonaan mahtuva taulukko siirretään ehyenä seuraavalle sivulle
                big = len(rows) >= 10
                est = len(rows) * (5.4 if big else 10) + 10
                threshold = 34 if est >= 240 else est
                if pdf.will_page_break(threshold):
                    pdf.add_page()
                # Sarakkeiden leveydet: 2 saraketta -> puoliksi,
                # muuten sisällön pituuden mukaan
                if ncols == 2:
                    col_widths = (87, 87)
                else:
                    weights = [
                        max(6, 4 + 2.0 * min(
                            max(len(sanitize(strip_md(r[ci]))) for r in rows), 36
                        ))
                        for ci in range(ncols)
                    ]
                    total = sum(weights)
                    col_widths = tuple(174 * w / total for w in weights)
                head_style = FontFace(emphasis="BOLD", fill_color=HEADER_BG, color=TEXT)
                with pdf.table(
                    col_widths=col_widths,
                    text_align="LEFT",
                    line_height=4.1 if big else 6,
                    padding=0.7 if big else 2,
                    borders_layout="HORIZONTAL_LINES",
                ) as table:
                    for ri, row in enumerate(rows):
                        tr = table.row()
                        if ri == 0:
                            tr.style = head_style
                        for cell in row:
                            plain = sanitize(strip_md(cell))
                            if ri > 0 and not big and re.fullmatch(r"\[[^\]]{1,60}\]", cell.strip()):
                                # Vihjesolu = täyttökenttä: vihje + tyhjä rivi kirjoitustilaa
                                plain += "\n"
                            # Tyhjät solut saavat kirjoituskorkeuden (pienissä lomaketaulukoissa)
                            if not big:
                                plain = plain if cell else "\n"
                            tr.cell(plain)
                pdf.ln(3.5)
            continue

        # Luettelot
        m = re.match(r"^(\s*)[-*]\s+(.*)$", line)
        if m:
            label = m.group(2)
            checkbox = label.startswith("☐")
            if checkbox:
                label = label[1:].lstrip()
            text = sanitize(fillable(strip_md(label)))
            x0 = 18 + min(len(m.group(1)) / 2, 8)
            pdf.set_font("helvetica", "", 9.3)
            th = pdf.multi_cell(0, 5, text, dry_run=True, output="HEIGHT", markdown=True)
            if checkbox:
                pdf.set_draw_color(*ACCENT)
                pdf.set_line_width(0.35)
                pdf.rect(x0 + 0.5, pdf.get_y() + 0.9, 3.6, 3.6)
                pdf.set_x(x0 + 7)
            else:
                pdf.set_text_color(*ACCENT)
                pdf.set_x(x0)
                pdf.set_font("helvetica", "B", 9.3)
                pdf.cell(5, 5, "-")
                pdf.set_font("helvetica", "", 9.3)
                pdf.set_text_color(*TEXT)
                pdf.set_x(x0 + 5)
            pdf.multi_cell(0, 5, text, new_x="LMARGIN", new_y="NEXT", markdown=True)
            pdf.ln(0.8)
            i += 1
            continue
        m = re.match(r"^(\s*)(\d+)\.\s+(.*)$", line)
        if m:
            text = sanitize(fillable(strip_md(m.group(3))))
            x0 = 18 + min(len(m.group(1)) / 2, 8)
            pdf.set_font("helvetica", "", 9.3)
            pdf.set_text_color(*ACCENT)
            pdf.set_x(x0)
            pdf.cell(6, 5, m.group(2) + ".")
            pdf.set_text_color(*TEXT)
            pdf.set_x(x0 + 6)
            pdf.multi_cell(0, 5, text, new_x="LMARGIN", new_y="NEXT", markdown=True)
            pdf.ln(0.8)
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
        text = sanitize(fillable(strip_md(" ".join(para))))
        pdf.set_font("helvetica", "", 9.3)
        pdf.multi_cell(0, 5, text, new_x="LMARGIN", new_y="NEXT", markdown=True)
        pdf.ln(2)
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
