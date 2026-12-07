# Roudarimanifesti

**Sitoumus tapahtuma-alan reilummista työtavoista.**

Roudarimanifesti on avoin sitoumusdokumentti, johon tapahtuma-alan toimijat, festivaalit, tuotannot ja agentuurit voivat sitoutua osoittaakseen parantavansa alan työoloja ja seuraavansa vähintään työhyvinvointiin liittyviä asioita.

Manifesti tunnistaa kaksi tasoa:

- **Perustaso (kaikille allekirjoittajille):** kirjalliset työsopimukset, lainmukaiset korvaukset ja lisät, lepoajat sekä työhyvinvoinnin vuosittainen seuranta.
- **Kehitystaso:** oma-aloitteinen edelläkävijyys, esimerkiksi talokohtainen työehtosopimus, palkkakartoitukset ja sitoumusten ulottaminen koko alihankintaketjuun.

## Sisältö

- `roudarimanifesti.md` – manifestin teksti: yhdeksän sitoumusta, perustaso ja kehitystaso, liittymismalli
- `manifest-data.js` – sitoumusten, mittarien ja tarkennettujen tehtävien data: jokaisella tehtävällä on tulos, todiste, vastuurooli ja aikataulu
- `index.html` – interaktiivinen versio: mittarit, tehtävälistat ja edistymisen seuranta
- `templates/` – valmiit pohjat toimijoille: sopimusmallit, työaikakirjanpito, talkooselvitys, hyvinvointikysely, helleohje, riskienarviointi ja alihankintasopimuksen työehtoliite
- `scripts/validate_signatories.py` – tarkistaa `ALLEKIRJOITTANEET.md`-taulukon muodon (ajetaan myös CI:ssä)

## Interaktiivisen version käyttö

Avaa `index.html` suoraan selaimessa. Sivu on täysin itsenäinen: ei ulkoisia kirjastoja eikä verkkoyhteyksiä (`manifest-data.js` ladataan samasta kansiosta).

Seurantaominaisuudet:

- Jokaisen tehtävän alta löytyvät tulos, todiste, vastuurooli ja aikataulu, sekä linkki valmiiseen pohjaan `templates/`-kansiosta.
- Ruksittuun tehtävään voi kirjata toteutumispäivän ja vastuuhenkilön.
- **Vie tila tiedostoon / tuo tila tiedostosta:** edistymisen varmuuskopio ja siirto koneelta toiselle.
- **Kopioi jakolinkki:** tila voidaan jakaa sisäisesti linkkinä.
- **Koosta vuosiraportti:** tulostettava kooste toteutuneista tehtävistä ja mittareista (situsointi 9:n vuosiselvitys).

Ruksitut tehtävät, päivämäärät ja allekirjoitukset tallentuvat selaimeen. Nollaa valinnat "Nollaa valinnat" -painikkeella.

Sivun voi julkaista GitHub Pagesin kautta: Repositorio -> Settings -> Pages -> Deploy from a branch -> main.

## Allekirjoittaminen

1. Avaa issue lomakkeella **"Liity allekirjoittajaksi"** (Issues -> New issue), niin ylläpitäjä lisää rivin puolestasi.
2. Tai forkkaa repositorio, lisää rivi `ALLEKIRJOITTANEET.md`-tiedostoon (toimija | vastuuhenkilö | liittymispäivä muodossa VVVV-KK-PP) ja avaa pull request.

Pull requestit tarkistetaan automaattisesti: rivimuoto, päivämäärät ja duplikaatit validoidaan `scripts/validate_signatories.py`-skriptillä.

## Kehittäminen ja keskustelu

Manifesti on tarkoitettu eläväksi dokumentiksi: käytännöt, jotka ovat nykyään kehitystasoa, voivat tulevaisuudessa olla perustasoa. Ehdotukset ja parannukset ovat tervetulleita issuin (lomake "Ehdota muutosta manifestiin") ja pull requestien kautta. Tehtävien sisältöä muokataan `manifest-data.js`-tiedostoon, josta sivu lukee sen.

## Lisenssi

Reposition sisältö on lisensoitu [Creative Commons Nimeä 4.0 Kansainvälinen (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.fi) -lisenssillä. Voit jakaa ja muokata sisältöä, kun nimeät alkuperäisen lähteen.
