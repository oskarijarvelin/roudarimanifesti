# Roudarimanifesti

**Reilumpi huominen tehdään yhdessä tänään.**

Sitoumusdokumentti, johon tapahtuma-alan toimijat, festivaalit, tuotannot ja agentuurit voivat sitoutua osoittaakseen parantavansa alan työoloja ja seuraavansa vähintään työhyvinvointiin liittyviä asioita.

Nykyinen versio on **3.0** (ks. [CHANGELOG.md](CHANGELOG.md)). Jokainen sitoumus koskee kaikkia allekirjoittajia, ja jokaisessa on kaksi tasoa:

- **Perustaso (kaikille allekirjoittajille):** lain ja noudatettavan työehtosopimuksen noudattaminen todennettavasti ja avoimesti: kirjalliset työsopimukset ja toimeksiannot, lainmukaiset korvaukset, lepoajat, häirinnän ehkäisy, työhyvinvoinnin vuosittainen seuranta ja julkinen vuositiivistelmä ydinmittareineen.
- **Tavoitetaso:** se, mikä menee lain ja työehtosopimusten yli, esimerkiksi talokohtainen työehtosopimus, palkkakartoitukset, lisät alan TES:n tasolla ilman sitovaa TES:iä, sitoumusten edellyttäminen koko alihankintaketjulta ja täydet toimeksiantosopimukset freelancereille.

## Sisältö

- `roudarimanifesti.md` – manifestin teksti: 12 sitoumusta, perustaso ja tavoitetaso, liittymismalli ja yhteiset ydinmittarit
- `roudarimanifesti-sv.md`, `roudarimanifesti-en.md` – manifesti ruotsiksi ja englanniksi (käännöksiä; suomenkielinen on sitova)
- `VAIKUTTAVUUS.md` – vaikuttavuuden seuranta: tekijäkysely, ydinmittareiden kirjaus (`data/ydinmittarit.csv`) ja vuosikatsaus (`scripts/vuosikatsaus.py`)
- `HALLINTO.md` – omistajuus, ohjausryhmä, muutosprosessi, allekirjoitusten vahvistus ja ilmoitukset laiminlyönneistä
- `TIETOSUOJA.md` – tietosuojaseloste
- `CHANGELOG.md` – manifestin versiot ja muutokset
- `KEHITYSSUUNNITELMA.md` – kriittinen arvio ja vaiheistettu kehityssuunnitelma
- `manifest-data.js` – sitoumusten, mittarien ja tarkennettujen tehtävien data: jokaisella tehtävällä on pysyvä tunniste, tulos, todiste, vastuurooli ja aikataulu
- `index.html` – interaktiivinen versio: mittarit, tehtävälistat ja edistymisen seuranta
- `teema.css`, `teema.js` – yhteinen tumma ja vaalea väriteema sekä teemavalitsin (oletuksena seurataan käyttöjärjestelmän asetusta)
- `templates/` – valmiit työkalut yrityksille PDF-muodossa (ensisijainen jaettava versio) ja markdownina (lähde):
  - `toimijan-kasikirja` – käyttöönotto 90 päivässä, vuosikello ja roolikohtaiset vastuut
  - `tyokalupakki` – käsikirja + kaikki pohjat yhdessä PDF:ssä (kansilehti ja sisällys)
  - työskentelyn pohjat: sopimusmallit (työ-, keikka- ja toimeksiantosopimus), työaikakirjanpito, talkooselvitys, hyvinvointikysely, häirintä- ja yhdenvertaisuusohje, helleohje, riskienarviointi, alihankintaliite, vuositiivistelmän pohja
  - viestinnän pohjat: perehdytysviesti, keikkavahvistuksen liite, kumppanikirje, tekijöiden oikeusheet (myös ruotsiksi ja englanniksi: `oikeusheet-sv`, `oikeusheet-en`)
- `scripts/validate_signatories.py` – tarkistaa `ALLEKIRJOITTANEET.md`-taulukon muodon (ajetaan myös CI:ssä)
- `scripts/generate_pdfs.py` – generoi PDF-pohjat markdown-lähteistä (`pip install fpdf2 && python3 scripts/generate_pdfs.py`)
- `scripts/generate_toolkit.py` – kokoaa työkalupakki-PDF:n (`pip install fpdf2 pypdf && python3 scripts/generate_toolkit.py`)
- `scripts/check_pdfs.py` – tarkistaa, että PDF:t vastaavat markdown-lähteitään (ajetaan CI:ssä)
- `tests/sivut.test.js` – sivujen ja työaikalaskurin testit jsdomissa (`npm ci && npm test`, ajetaan CI:ssä)

## Interaktiivisen version käyttö

Avaa `index.html` suoraan selaimessa. Sivu on täysin itsenäinen: ei ulkoisia kirjastoja eikä verkkoyhteyksiä (`manifest-data.js`, `teema.css` ja `teema.js` ladataan samasta kansiosta). Julkinen allekirjoittajalista luetaan `ALLEKIRJOITTANEET.md`-tiedostosta, joten se näkyy vain, kun sivu avataan verkko-osoitteesta (GitHub Pages tai paikallisesti esim. `python3 -m http.server`).

Sivun **"Aloita tästä"**-osio vie työnantajan neljän askeleen polkuun: 1) toimijan käsikirja (myös pienen toimijan polku), 2) työkalupakki-PDF, 3) itsearviointi sitoumusten kautta, 4) allekirjoittaminen. **"Tekijälle"**-osio kertoo roudarille, mitä allekirjoittajalta voi odottaa ja minne ottaa yhteyttä, jos sitoumukset eivät toteudu.

Seurantaominaisuudet:

- **Aloita tästä** -osio vie työnantajan neljän askeleen polkuun (käsikirja, työkalupakki, itsearviointi, allekirjoittaminen).
- Jokaisen tehtävän alta löytyvät tulos, todiste, vastuurooli ja aikataulu, sekä linkki valmiiseen pohjaan `templates/`-kansiosta.
- Ruksittuun tehtävään voi kirjata toteutumispäivän ja vastuuhenkilön.
- **Työaikalaskuri** (omalla sivullaan `tyoaikalaskuri.html`): yhden tekijän kuukausikirjanpito. Laskuri laskee päivä-, viikko- ja kuukausitunnit sekä lepoajat automaattisesti, myös kuukauden vaihteen yli, ja varoittaa, kun vuorokausilepo (11 h), viikkolepo (35 h) tai sovittu työaika (h/vko tai h/kk) ylittyy. Päivälle voi kirjata kaksi erillistä vuoroa, ja kuukauden voi ladata CSV-tiedostona. Kenttien välillä siirrytään Enterillä ja nuolilla. Sivun alussa on tekijän oma **Tarkista oma keikkasi** -näkymä: muutaman vuoron tai viikon tarkistus ilman kuukausikirjanpitoa (vuorokausilepo, 35 tunnin viikkovapaa, tauot, viikon tunnit, yö- ja sunnuntaitunnit) ja yhteenveto tekstinä esimerkiksi esihenkilölle lähetettäväksi.
- **Vie tila tiedostoon / tuo tila tiedostosta:** edistymisen varmuuskopio ja siirto koneelta toiselle (sisältää työaikalaskurin).
- **Kopioi jakolinkki:** tila voidaan jakaa sisäisesti linkkinä.
- **Koosta vuosiraportti:** tulostettava kooste toteutuneista tehtävistä ja mittareista (liittymisen ja seurannan kohta 3: vuosittainen raportointi).

Ruksitut tehtävät, päivämäärät ja allekirjoitukset tallentuvat selaimeen. Nollaa valinnat "Nollaa valinnat" -painikkeella.

Sivun voi julkaista GitHub Pagesin kautta: Repositorio -> Settings -> Pages -> Deploy from a branch -> main.

## Allekirjoittaminen

1. Ilmoittaudu [GitHub-lomakkeella](https://github.com/oskarijarvelin/roudarimanifesti/issues/new?template=liity-allekirjoittajaksi.yml) tai sähköpostilla osoitteeseen oskari@roudaa.fi. Sivun allekirjoituslomake esitäyttää kummankin.
2. Lähetä vastuuhenkilön nimi ja yhteystiedot sähköpostilla organisaation omasta osoitteesta. Julkisella listalla näytetään vain vastuuhenkilön rooli.
3. Ylläpitäjä vahvistaa allekirjoituksen ja lisää rivin `ALLEKIRJOITTANEET.md`-tiedostoon (logo | toimija | vastuurooli | liittymispäivä VVVV-KK-PP | manifestin versio). Logot tallennetaan `logot/`-kansioon.

Pull requestit tarkistetaan automaattisesti: rivimuoto, päivämäärät (todellinen päivä, ei tulevaisuudessa), logon muoto, manifestin versio ja duplikaatit validoidaan `scripts/validate_signatories.py`-skriptillä. Allekirjoitusten vahvistus, vuosittainen vahvistuspyyntö ja ilmoitukset laiminlyönneistä on kuvattu tiedostossa [HALLINTO.md](HALLINTO.md).

## Kehittäminen ja keskustelu

Manifesti on tarkoitettu eläväksi dokumentiksi: käytännöt, jotka ovat nykyään tavoitetasoa, voivat tulevaisuudessa olla perustasoa. Ehdotukset ja parannukset ovat tervetulleita issuin (lomake "Ehdota muutosta manifestiin") ja pull requestien kautta. Muutosprosessi ja lausuntoajat on kuvattu tiedostossa [HALLINTO.md](HALLINTO.md). Tehtävien sisältöä muokataan `manifest-data.js`-tiedostoon, josta sivu lukee sen.

## Lisenssi

Reposition sisältö on lisensoitu [Creative Commons Nimeä 4.0 Kansainvälinen (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.fi) -lisenssillä. Voit jakaa ja muokata sisältöä, kun nimeät alkuperäisen lähteen.
