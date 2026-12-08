# Hallintomalli

Tämä asiakirja kertoo, kuka Roudarimanifestista päättää, miten sitä muutetaan, miten allekirjoitukset vahvistetaan ja mitä tapahtuu, jos allekirjoittaja ei noudata sitoumuksiaan.

## Omistajuus

Roudarimanifesti on **avoin verkosto**: se kuuluu tekijöille ja toimijoille, jotka sitä käyttävät ja kehittävät. Sisältö on lisensoitu CC BY 4.0 -lisenssillä.

Manifestia ylläpitää toistaiseksi **Oskari Järvelin** (oskari@roudaa.fi). Ylläpitäjä vastaa repositoriosta, allekirjoitusten käsittelystä ja muutosprosessin vetämisestä. Tavoitteena on siirtää päätösvalta ohjausryhmälle ja myöhemmin mahdollisesti yhdistykselle.

## Ohjausryhmä

Ohjausryhmä kootaan, kun manifestilla on vähintään yksi tekijäpuolen ja yksi työnantajapuolen taustataho.

- **Kokoonpano:** yhtä monta tekijöiden edustajaa (esim. roudarit, freelancerit, liitot) ja työnantajien edustajaa (esim. festivaalit, tuotantoyhtiöt, agentuurit), yhteensä 4–8 jäsentä. Ylläpitäjä toimii sihteerinä.
- **Toimikausi:** kaksi vuotta. Jäsenet ilmoittavat sidonnaisuutensa julkisesti.
- **Päätökset:** tehdään yksimielisyyteen pyrkien. Jos yksimielisyyttä ei synny, muutos vaatii enemmistön **sekä** tekijä- että työnantajapuolelta. Kumpikaan puoli ei voi yksin muuttaa perustasoa.
- **Avoimuus:** kokousten päätökset kirjataan repositorioon.

Ennen ohjausryhmän perustamista ylläpitäjä päättää muutoksista tämän asiakirjan prosessin mukaisesti ja pyytää lausunnot taustatahoilta.

## Muutosprosessi

1. **Ehdotus:** kuka tahansa voi ehdottaa muutosta issuella ("Ehdota muutosta manifestiin") tai sähköpostilla.
2. **Luonnos:** hyväksyttävä ehdotus kirjoitetaan pull requestiksi, jossa näkyvät muutokset manifestiin, tehtävädataan ja pohjiin.
3. **Lausuntoaika:**
   - korjaus (kirjoitusvirhe, työkalu, selvennys ilman sisältömuutosta): ei lausuntoaikaa
   - väliversio (esim. 1.1, uusi tai muutettu tavoitetason käytäntö): vähintään 30 päivää
   - pääversio (esim. 2.0, perustason muutos): vähintään 60 päivää, ja allekirjoittajille ilmoitetaan erikseen.
4. **Päätös:** ohjausryhmä tai sen puuttuessa ylläpitäjä. Päätös perusteluineen kirjataan pull requestiin.
5. **Julkaisu:** versio ja muutokset kirjataan tiedostoon [CHANGELOG.md](CHANGELOG.md). Ruotsin- ja englanninkieliset käännökset (manifesti ja oikeusheet) päivitetään samassa yhteydessä. Suomenkielinen versio on sitova; CI tarkistaa, että käännöksissä on sama versio, sitoumusten määrä ja ydinmittarit.

Allekirjoittaja on sitoutunut siihen versioon, joka on merkitty allekirjoittajalistaan. Uusi pääversio ei sido aiempia allekirjoittajia, ennen kuin he vahvistavat sen. Pääversion julkaisusta 12 kuukauden kuluttua listalla näytetään, mihin versioon kukin on sitoutunut.

## Vuosikello ja päivityskierros

Ylläpitäjä (myöhemmin ohjausryhmä) seuraa manifestin vaikuttavuutta ja päivittää sitä vuosittain. Seurannan lähteet ja menetelmät kuvataan tiedostossa [VAIKUTTAVUUS.md](VAIKUTTAVUUS.md).

| Ajankohta | Tehtävä |
| --- | --- |
| Tammikuu | Vuosittainen vahvistus allekirjoittajilta (ks. alla). |
| 31.3. mennessä | Allekirjoittajat ilmoittavat edellisen vuoden vuositiivistelmän. Ylläpitäjä kirjaa ydinmittarit tiedostoon `data/ydinmittarit.csv` ja muistuttaa niitä, jotka eivät ole ilmoittaneet. Tiivistelmä on perustasoa, joten jos sitä ei ilmoiteta muistutuksen jälkeen, sovelletaan laiminlyöntimenettelyä. |
| Huhtikuu | Vuosikatsaus: allekirjoittajat, raportointiaste, ydinmittarit ja tekijäkyselyn tulokset (`scripts/vuosikatsaus.py`). |
| Touko–kesäkuu | Päivityskierros: vuosikatsauksen ja palautteen perusteella päätetään, tarvitaanko uusi versio. Muutokset valmistellaan muutosprosessin mukaisesti. |
| Loka–marraskuu | Tekijäkysely koko alalle kauden päätyttyä. |

**Tavoitetasosta perustasoon.** Päivityskierroksella arvioidaan jokainen tavoitetason käytäntö. Käytäntöä ehdotetaan perustasoon, kun

- vähintään puolet vuositiivistelmän julkaisseista allekirjoittajista kertoo toteuttavansa sen, tai tekijäkysely osoittaa sen puuttumisen olevan alan suurimpia ongelmia, **ja**
- se on toteutettavissa myös pienelle toimijalle ilman kohtuuttomia kustannuksia (ks. toimijan käsikirjan pienen toimijan polku).

Perustason nosto on pääversio, joten siihen sovelletaan 60 päivän lausuntoaikaa ja allekirjoittajille ilmoitetaan erikseen.

## Allekirjoittaminen ja vahvistus

1. Toimija ilmoittautuu GitHub-lomakkeella tai sähköpostilla osoitteeseen oskari@roudaa.fi.
2. Julkisesti näytetään toimijan nimi, vastuuhenkilön **rooli**, logo, liittymispäivä ja versio. Vastuuhenkilön nimi ja yhteystiedot annetaan vain ylläpitäjälle sähköpostilla, ei julkiseen issueen.
3. Ylläpitäjä vahvistaa allekirjoituksen **organisaation omasta sähköpostiosoitteesta** (organisaation verkkotunnus tai julkisilla sivuilla mainittu osoite). Vahvistamatonta allekirjoitusta ei lisätä listalle.
4. Vahvistuksen jälkeen ylläpitäjä lisää rivin tiedostoon [ALLEKIRJOITTANEET.md](ALLEKIRJOITTANEET.md).

**Vuosittainen vahvistus:** ylläpitäjä pyytää allekirjoittajia vahvistamaan sitoumuksen ja vastuuhenkilön kerran vuodessa (tammikuussa). Jos allekirjoittaja ei vastaa 60 päivän kuluessa, se poistetaan listalta. Allekirjoittaja voi palata listalle uudella ilmoittautumisella.

**Oma poistopyyntö:** allekirjoittaja poistetaan listalta viimeistään 14 päivän kuluessa pyynnöstä.

## Ilmoitukset sitoumusten laiminlyönnistä

Tekijä tai muu taho voi ilmoittaa, jos allekirjoittaja ei noudata sitoumuksiaan.

- **Ilmoitukset tehdään sähköpostilla** osoitteeseen oskari@roudaa.fi, **ei julkisella issuella**. Näin ilmoittaja ei altistu vastatoimille.
- Ilmoittajan henkilöllisyyttä ei kerrota allekirjoittajalle ilman ilmoittajan suostumusta. Pienessä organisaatiossa henkilöllisyys voi silti olla pääteltävissä ilmoituksen sisällöstä, ja tämä käydään ilmoittajan kanssa läpi ennen yhteydenottoa.
- **Käsittely:**
  1. Ylläpitäjä vastaa ilmoittajalle 14 päivän kuluessa.
  2. Allekirjoittajalta pyydetään selvitys 30 päivän kuluessa.
  3. Jos laiminlyönti todetaan, allekirjoittaja saa enintään 90 päivää korjata sen ja kertoa korjauksesta.
  4. Jos asiaa ei korjata tai laiminlyönti on vakava tai toistuva, allekirjoittaja poistetaan listalta. Poistosta kirjataan julkinen merkintä tiedostoon [ALLEKIRJOITTANEET.md](ALLEKIRJOITTANEET.md) ilman ilmoittajaa koskevia tietoja.
- **Manifesti ei ole viranomainen.** Jos epäilet lainvastaisuutta (esim. palkat, työaika, työturvallisuus), ota yhteys myös työsuojeluviranomaiseen (tyosuojelu.fi) ja omaan liittoosi tai luottamushenkilöösi. Manifestin menettely ei korvaa niitä.

## Tietosuoja

Henkilötietojen käsittely on kuvattu tiedostossa [TIETOSUOJA.md](TIETOSUOJA.md).
