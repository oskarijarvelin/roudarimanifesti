"""Testaa scripts/vuosikatsaus.py:n esimerkkidatalla (vain standardikirjasto).

Ajo: python3 tests/test_vuosikatsaus.py
"""
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
import vuosikatsaus as vk  # noqa: E402

SIGS = """# Allekirjoittaneet

| Logo | Toimija | Vastuurooli | Liittymispäivä | Versio |
| --- | --- | --- | --- | --- |
| | A Oy | Toimitusjohtaja | 2027-02-01 | 2.0 |
| | B ry | Puheenjohtaja | 2027-05-15 | 2.0 |
| | C Oy | HR | 2027-09-01 | 2.0 |
| | D Oy | Tuottaja | 2028-01-10 | 2.0 |

## Listalta poistetut

- E Oy, 2027-11-01: vuosivahvistus puuttui.
"""
REPORTS = """# Vuosiraportit

| Toimija | Vuosi | Linkki raporttiin | Keskeiset havainnot |
| --- | --- | --- | --- |
| A Oy | 2027 | https://a.example/raportti | |
| C Oy | 2027 | https://c.example/raportti | |
| A Oy | 2026 | https://a.example/vanha | |
"""
HEAD = ";".join(vk.HEADER)
CSV_OK = HEAD + """
A Oy;2027;95;4;100;70;3;1;0;12,5
C Oy;2027;80;10;;55;1;0;6;20
A Oy;2026;90;8;90;60;2;2;0;18
"""


class Vuosikatsaus(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        root = Path(self.tmp.name)
        (root / "data").mkdir()
        (root / "ALLEKIRJOITTANEET.md").write_text(SIGS, encoding="utf-8")
        (root / "VUOSIRAPORTIT.md").write_text(REPORTS, encoding="utf-8")
        self.csv = root / "data" / "ydinmittarit.csv"
        self.csv.write_text(CSV_OK, encoding="utf-8")
        self.old = vk.ROOT, vk.CSV_PATH
        vk.ROOT, vk.CSV_PATH = root, self.csv

    def tearDown(self):
        vk.ROOT, vk.CSV_PATH = self.old
        self.tmp.cleanup()

    def test_review(self):
        text = vk.review(2027)
        self.assertIn("Allekirjoittajia vuoden lopussa: **3**, joista uusia vuonna 2027: 3", text)
        self.assertIn("Versioittain: 2.0: 3", text)
        self.assertIn("Listalta poistettuja (kaikkiaan): 1", text)
        self.assertIn("Ilmoitettuja vuosiraportteja vuodelta 2027: **2**", text)
        # A ja B liittyivät viimeistään 30.6.; niistä A raportoi
        self.assertIn("Raportointiaste: 1/2 (50 %)", text)
        self.assertIn("| Lepoaikapoikkeamat (kpl) | 2 | 7 | 4–10 | 8 |", text)
        self.assertIn("| Dokumentoitu ylityösuostumus (%) | 1 | 100 | 100–100 | 90 |", text)
        self.assertIn("| Freelancereiden laskujen maksuaika, keskimäärin (pv) | 2 | 16,2 | 12,5–20 | 18 |", text)

    def test_check_rejects_bad_rows(self):
        self.csv.write_text(HEAD + "\nA Oy;27;120;-1;x;;;;;\nA Oy;27;;;;;;;;\n", encoding="utf-8")
        _, errors = vk.read_metrics()
        text = "\n".join(errors)
        for expected in ["vuosi ei ole muotoa", "sopimuskattavuus_pct on sallitun välin ulkopuolella",
                         "lepopoikkeamat_kpl on sallitun välin ulkopuolella", "ylityosuostumus_pct ei ole luku", "on jo kirjattu"]:
            self.assertIn(expected, text)

    def test_check_rejects_wrong_header(self):
        self.csv.write_text("toimija;vuosi\n", encoding="utf-8")
        _, errors = vk.read_metrics()
        self.assertTrue(errors and "otsikkorivin" in errors[0])


if __name__ == "__main__":
    unittest.main()
