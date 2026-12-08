# Roudarimanifestin kehityssuunnitelma

*Laadittu 2026-12-08 kriittisen läpikäynnin pohjalta. Koskee manifestitekstiä, tehtävädataa, pohjia, sivustoa ja hallintomallia. Tila päivitetty 2026-12-08 (manifestin versio 3.0).*

## 1. Tiivistelmä

Projekti on teknisesti kunnianhimoinen. Siinä on yhdeksän sitoumusta, 35 tehtävää mittareineen, 13 pohjaa, kokoava työkalupakki ja kaksi interaktiivista työkalua. Kokonaisuus on kuitenkin rakennettu yhdessä päivässä yhden ihmisen voimin, eikä allekirjoittajia ole vielä yhtään. Suurimmat riskit eivät ole teknisiä, vaan ne koskevat **uskottavuutta**:

1. **Kenen manifesti tämä on?** Takana ei ole yhteisöä, tekijöiden ääntä eikä työnantajien edustusta. Allekirjoituksia ei myöskään todenneta.
2. **Mitä manifesti lisää lakiin?** Perustaso toistaa pitkälti lakisääteisiä velvoitteita. Arvo syntyy todennettavuudesta ja avoimuudesta, mutta tekstissä tätä ei sanota.
3. **Ketä manifesti suojaa?** Määritelmä kattaa freelancerit, mutta sitoumukset puhuvat lähes pelkästään työsuhteista.
4. **Toimivatko työkalut?** Kahdessa työkalussa on bugeja, jotka hävittävät käyttäjän dataa tai antavat väärän kuvan lepoajoista. Ne syövät luottamusta juuri siellä, missä manifesti lupaa täsmällisyyttä.

Suositus: korjaa ensin bugit ja tekstivirheet (vaihe 0). Hanki sen jälkeen manifestille taustatukea ja juridinen tarkistus (vaihe 1) ennen kuin sitä markkinoidaan laajemmin.

> Tiivistelmä ja luku 2 kuvaavat lähtötilannetta ennen korjauksia (versio ilman numeroa, 9 sitoumusta). Nykytila on alla.

### Tilannekatsaus 2026-12-08

**Tehty.** Kaikki koodilla ja tekstillä tehtävissä oleva on toteutettu, ja manifesti on versiossa **3.0**:

| Vaihe | Tila | Mitä tehtiin |
| --- | --- | --- |
| 0 Korjaukset | ✅ valmis | Kaikki 13 bugia, kielivirheet ja ristiriidat korjattu; versiointi ja muutoshistoria (v1.0) |
| 1 Legitimiteetti | ◐ hallinto valmis | Hallintomalli, allekirjoitus sähköpostilla ja vahvistus, rikkomus- ja poistomenettely, tietosuoja (v1.1) |
| 2 Sisältö | ✅ valmis | Versio 2.0: perustaso = laki todennettavasti, freelancerit, häirintä, kiertueet, erityisriskit, julkinen vuositiivistelmä ja 8 ydinmittaria. Versio 3.0: järjestäytymisvapaus ja edustus (sitoumus 12) |
| 3 Työkalut | ◐ koodi valmis | Testit ja PDF-tarkistus CI:ssä, työaikalaskurin kaksi vuoroa ja kuukausirajat, tekijän osio ja keikkatarkistus laskurissa, pienen toimijan polku, saavutettavuus ja vaalea teema, ruotsin- ja englanninkielinen manifesti ja oikeusheet |
| 4 Vaikuttavuus | ◐ työkalut valmiit | Tekijäkyselyn pohja, ydinmittarien kirjaus ja vuosikatsausskripti, vuosikello hallintomallissa |

Tilanne numeroina: 12 sitoumusta, 59 tehtävää, 19 pohjaa (17 suomeksi, oikeusheet myös ruotsiksi ja englanniksi), 0 allekirjoittajaa. CI tarkistaa allekirjoittajat, datan, manifestin ja käännösten yhtenäisyyden, ydinmittarit, sivut (jsdom) ja PDF:t.

**Avoinna, tärkeysjärjestyksessä:**

1. **Taustatahot** tekijä- ja työnantajapuolelta (vaihe 1). Manifestin uskottavuus riippuu eniten tästä.
2. **Juristin tarkistus** sopimuspohjille, oikeusheetille ja versioiden 2.0–3.0 lakiviittauksille (melun toiminta-arvot, 30 hengen raja suunnitelmille, sunnuntaityön korotus, luottamusvaltuutetun ja työsuojeluvaltuutetun valinta). Samalla sopimuspohjiin TSL 2:4 §:n tietovaatimukset ja vaihteleva työaika (vaihe 1).
3. **Tekijäkyselyn lähtötaso** ennen laajempaa julkistusta (vaihe 4).
4. **Lausuntokierros ja 3–5 pilottitoimijaa**, joiden kanssa julkaistaan ensimmäiset allekirjoitukset (vaihe 1).
5. **Käännösten tarkistus** äidinkielisellä lukijalla ja **saavutettavuuden käyttäjätestaus** (vaihe 3).
Kaikki kohdat vaativat ylläpitäjän omaa työtä tai ulkopuolisia ihmisiä; repositoriossa tehtävät kohdat on toteutettu.

---

## 2. Kriittiset havainnot

### 2.1 Manifestin sisältö

**Perustaso on pääosin lakia.** Kirjallinen sopimus, 11 tunnin vuorokausilepo, 35 tunnin viikkolepo, ylityön suostumus ja ylityökorvaukset ovat jo lakisääteisiä velvoitteita, ja turvallisuus kuuluu työturvallisuuslakiin. Lain noudattamista ei ole väärin vaatia, koska ala ei aina noudata sitä. Teksti kuitenkin antaa ymmärtää, että allekirjoittaja tekee jotain lain yli. Ehdotus: sanotaan suoraan, että *perustaso = lain noudattaminen todennettavasti ja avoimesti*. Silloin lisäarvo on dokumentointi, seuranta ja julkisuus.

**Freelancer-aukko.** Johdanto nostaa esiin freelancereiden heikon oikeusturvan, mutta yksikään sitoumus ei käsittele toimeksiantosuhteita. Puuttuu:
- toimeksiantosopimuksen malli (nyt keikkasopimusmalli sekoittaa työsuhteen ja "palkkion")
- maksuaika (esim. enintään 14 päivää)
- peruutusehdot ja peruutuskorvaus
- laskutuspalveluiden ja kevytyrittäjien asema
- **näennäisyrittäjyys**: jos työssä on työsuhteen tunnusmerkit, se on työsuhde nimestä riippumatta.

**Juridiset epätarkkuudet:**
- Sitoumus 2 ja oikeusheet esittävät ilta-, yö- ja sunnuntailisät oikeuksina. Ilta- ja yölisät perustuvat kuitenkin TES:iin, eivät lakiin. Monella tapahtuma-alan toimijalla ei ole sitovaa TES:iä, ja silloin "soveltuvan TES:n mukaisesti" voi tarkoittaa nollaa euroa. Manifestin pitää kertoa, mitä noudatetaan silloin, kun TES:iä ei ole (esim. vähimmäislisät manifestin omana tasona tai viittaus nimettyyn TES:iin).
- `templates/keikkasopimusmalli.md`: määräaikaisuuden peruste on TSL 1 luvun **3 §:ssä**, ei 1 §:ssä.
- `templates/tyosopimusmalli.md`: tarkista TSL 2:4 §:n vuonna 2022 voimaan tulleet tietovaatimukset (mm. tapaturmavakuutuksen vakuutuslaitos, irtisanomismenettely, vaihtelevan työajan ehdot). Vaihteleva työaika (TSL 1:11) on keikkatyössä keskeinen asia, mutta pohjat eivät käsittele sitä lainkaan.
- Sitoumus 4: "talkoolaisia kohdellaan työntekijöinä" on juridisesti harhaanjohtava muotoilu, koska talkoolainen ei ole työsuhteessa. Parempi muotoilu on esimerkiksi: "talkoolaisten olosuhteet, turvallisuus ja kohtelu ovat samaa tasoa kuin työntekijöillä".

**Porsaanreiät ja väljät ilmaukset:**
- "Kannattavassa toiminnassa" (sitoumus 4): kuka määrittelee? Tappiollinen festivaali voisi korvata ydinhenkilöstön talkoilla.
- "Suosii" (sitoumus 8): ei todennettavissa.
- "Mielellään julkisesti" (raportointi): jos julkista raportointia ei vaadita, ulkopuolinen ei voi tietää, toteutuuko mikään.

**Puuttuvat teemat**, jotka ovat alalla todellisia:
- häirintä, syrjintä ja yhdenvertaisuus (nyt vain "henkinen turvallisuus")
- matka-aika ja ajoturvallisuus pitkän purkuvuoron jälkeen, majoitus ja ruokailu kiertueella
- alan erityisriskit: kuulonsuojelu, nostot ja kuormat, korkealla työskentely ja riggaus, yötyö
- järjestäytymisvapaus, luottamusmies tai työsuojeluvaltuutettu
- ulkoiset avun kanavat tekijälle (työsuojeluviranomainen, liitto); oikeusheet ohjaa nyt vain organisaation omaan kanavaan.

**Sisäiset ristiriidat:**

| Asia | Manifestiteksti | Data / pohjat |
| --- | --- | --- |
| Palkkakartoitus | tavoitetasoa | perustason tehtävä (`palkka`) |
| Alihankintaketju | "ulottaminen koko ketjuun" on tavoitetasoa | sitoumus 8 koskee kaikkia, alihankintaliite on perustasoa |
| Vuorolistat 2 vk etukäteen | – | tavoitetasoa datassa, mutta käsikirjan 31–60 päivän perustaso-osuudessa |
| Vuosiraportointi | Liittyminen ja seuranta, kohta 3 | sivu ja issue-lomake viittaavat "sitoumukseen 9" |
| Anonyymi palautekanava | ei mainita | perustason mittari (pienessä organisaatiossa anonymiteetti on harhaa) |
| Ensimmäinen kartoitus | 6 kuukauden kuluessa | käsikirja 90 päivässä |

**Mittarit:** tavoite "0 lepoaikarikettä" kannustaa olemaan kirjaamatta rikkeitä. Parempi on raportoida määrä ja trendi sekä kertoa, mitä rikkeille tehtiin.

**Kieli- ja kirjoitusvirheet** (osa näkyy suoraan sivulla ja PDF:issä):
- `roudarimanifesti.md`: "ehoistaan" (oik. ehdoistaan), "Työhyvinvointia seurataan ja *sen* näkyy teoissa" (oik. *se*)
- `manifest-data.js`: "virhepuosuus", "Kumppanlista"
- `templates/tyosopimusmalli.md`: "Päikka", "Työn alkamis- ja kesto"
- `templates/keikkasopimusmalli.md`: "työsuhte", "Tilanne osapuoli", "riskiarvio osoite"
- `templates/oikeusheet.md`: "talkootalkoita", otsikko "mitä sinulla on oikeus olla"
- `README.md`: "situsointi 9"
- "TEME" vs. "Teme" vaihtelee.

### 2.2 Hallinto ja uskottavuus

- **Ei taustayhteisöä.** Repo, domain ja ylläpito ovat yhden henkilön nimissä. Työnantaja kysyy ensimmäiseksi, kuka manifestin takana on, ja tekijä kysyy, ovatko tekijät olleet mukana laatimassa sitä.
- **Allekirjoituksia ei todenneta.** Kuka tahansa voi allekirjoittaa minkä tahansa organisaation nimissä. Menettelyä rikkomuksille, valituksille tai listalta poistamiselle ei ole.
- **Ei versiointia.** Manifestilla ei ole versionumeroa eikä muutoshistoriaa. Allekirjoittaja ei tiedä, mihin tekstiin sitoutui, jos teksti muuttuu myöhemmin.
- **GitHub on kynnys.** Tapahtuma-alan HR- ja tuotantoihmiset eivät käytä GitHubia, ja nyt ainoa allekirjoituspolku kulkee GitHub-issuen kautta.
- **Tietosuoja.** Vastuuhenkilön nimi päätyy julkiseen issueen ja git-historiaan pysyvästi. Tietosuojaselostetta ei ole. Jakolinkit (`#tila=`) sisältävät tehtävien vastuuhenkilöiden nimet, ja niitä ohjataan jakamaan julkisessa issuessa.
- **Logot hotlinkataan** ulkoisista osoitteista. Kuvan sisältö voi vaihtua jälkikäteen, ja kuvapalvelin näkee jokaisen sivun katselun.
- **Repon perustiedot puuttuvat.** Kuvaus ja kotisivu-URL ovat tyhjiä, ja Discussions on pois päältä, vaikka issue-lomake linkittää sinne.

### 2.3 Sivusto ja työkalut: todennetut bugit

| # | Vakavuus | Havainto | Sijainti |
| --- | --- | --- | --- |
| 1 | **Kriittinen** | **Työaikalaskurin data katoaa.** Etusivu lataa tallennuksesta vain `tasks`, `open` ja `sigs`, ja jokainen tallennus (ruksi, haitarin avaus) kirjoittaa tallennuksen yli ilman `worktime`-kenttää. Myös "Vie tila tiedostoon" jättää työaikadatan pois, vaikka README lupaa muuta. | `index.html:650`, `:669` |
| 2 | **Kriittinen** | **Viikkolepotarkistus ei käytännössä koskaan varoita.** Lepojaksoihin lasketaan väli kuukauden alusta tai loppuun, joten "pisin lepo" on aina satoja tunteja. Simuloitu: 7 × 12 h työpäivää putkeen → pisin lepo 412 h, ei varoitusta. | `tyoaikalaskuri.html:423` |
| 3 | Korkea | **Jakolinkki ylikirjoittaa vastaanottajan oman tilan** ilman vahvistusta. Näkymä ei päivity, joten ruudulla näkyy vanha tila ja tallennuksessa uusi. | `index.html:958–970` |
| 4 | Korkea | **Allekirjoittajataulukko näyttää vain selaimen oman tilan**, ei julkista listaa. Jokainen kävijä näkee viestin "Ole ensimmäinen", ja allekirjoittaja näkee oman nimensä kuin se olisi jo julkinen. | `index.html:1026` |
| 5 | Korkea | **Tehtävien tila tallennetaan järjestysnumerolla** (`id-t0`, `id-t1`…). Kun tehtävä lisätään tai poistetaan, käyttäjien ruksit siirtyvät väärille tehtäville, mikä ei sovi "elävään dokumenttiin". | `index.html:746` |
| 6 | Keski | Meta description sanoo "10 sitoumusta", oikea määrä on 9. | `index.html:23` |
| 7 | Keski | Tulostettuun vuosiraporttiin tulostuvat myös intro- ja "Aloita tästä" -osiot, koska print-CSS ei piilota niitä. | `index.html:498` |
| 8 | Keski | Issue-lomakkeen Discussions-linkki on rikki. Vuosiraportin vuosivalikko on kovakoodattu (2024–2026), joten vuodelle 2027 raportointi ei onnistu. | `.github/ISSUE_TEMPLATE/` |
| 9 | Keski | Saavutettavuus: `<h3>` on `<button>`-elementin sisällä (virheellinen HTML), allekirjoituslomakkeen kentiltä puuttuvat labelit (pelkkä placeholder), `<main>`-elementti ja ohituslinkki puuttuvat. | `index.html` |
| 10 | Keski | Työaikalaskuri sallii vain yhden vuoron päivässä (ei esim. aamun rakennusvuoroa ja illan keikkaa), eikä lepolaskenta jatku kuukauden rajan yli. | `tyoaikalaskuri.html` |
| 11 | Matala | Allekirjoittajavalidaattori hyväksyy mahdottomat päivämäärät (esim. 2026-13-45) ja tulevaisuuden päivät. | `scripts/validate_signatories.py` |
| 12 | Matala | PDF:t ja niiden md-lähteet voivat erkaantua toisistaan, koska CI ei generoi eikä tarkista niitä. | `scripts/`, `.github/workflows/ci.yml` |
| 13 | Matala | `manifest-data.js` kertoo olevansa "manifestitekstin yhteinen lähde", mutta teksti elää erikseen tiedostossa `roudarimanifesti.md`. Otsikot on jo kopioitu kahteen paikkaan. Lisäksi `levels`-kenttä ei vastaa tehtävien tasoja (esim. `sopimukset` on merkitty pelkäksi perustasoksi, vaikka siinä on tavoitetason tehtävä). | `manifest-data.js` |

---

## 3. Kehityssuunnitelma

### Vaihe 0: Korjaukset ✅ tehty 2026-12-08

Tavoite: kaikki, mikä on jo julkaistu, on oikein ja toimii.

- [x] **Bugi 1:** molemmat sivut säilyttävät toistensa datan ja lukevat tuoreen tilan ennen tallennusta. Vienti sisältää työaikadatan, ja etusivun nollaus jättää työaikakirjaukset ennalleen.
- [x] **Bugi 2:** lepoajat lasketaan myös kuukauden rajan yli. Viikkolepo tarkistetaan ISO-viikoittain: jokaisella viikolla pitää alkaa vähintään 35 tunnin vapaa, joka saa jatkua seuraavan viikon puolelle.
- [x] **Bugi 3:** jakolinkki kysyy ennen kuin korvaa oman tilan, ja näkymä päivittyy heti.
- [x] **Bugi 4:** sivu lukee julkisen listan suoraan `ALLEKIRJOITTANEET.md`:stä. Omat ilmoitukset näkyvät erikseen käsittelyä odottavina.
- [x] **Bugi 5:** jokaisella tehtävällä on pysyvä `id`. Vanhat järjestysnumeroavaimet muunnetaan automaattisesti, ja CI tarkistaa, että id:t ovat yksilöllisiä.
- [x] Bugit 6–9 ja 11: meta description, tulostus, Discussions-linkki, vapaa vuosikenttä, saavutettavuus (otsikkorakenne, labelit, `<main>`, ohituslinkki) ja validaattori (todellinen päivä, ei tulevaisuutta, logon muoto, versio).
- [x] Kielivirheet manifestissa, datassa ja kaikissa pohjissa sekä TSL-pykäläviittaus. PDF:t generoitu uudelleen.
- [x] Ristiriidat yhtenäistetty: palkkakartoitus on tavoitetasoa, sitoumuksen 8 perus- ja tavoitetaso on erotettu, palautekanavan nimettömyys on täsmennetty, vuorolistat on merkitty tavoitetasoksi, käsikirjan 90 päivää on suositus (vaatimus on 6 kk) ja vuosiraportointi viittaa oikeaan kohtaan.
- [x] Manifestin versio **1.0** ja `CHANGELOG.md`. Allekirjoittajataulukossa ja -lomakkeessa on versiosarake. CI tarkistaa, että manifestin ja datan otsikot ja versio täsmäävät.
- [x] Repon kuvaus ja kotisivu-URL asetettu, Discussions-linkki poistettu.

Jäljelle jäi vaiheeseen 3: sivujen automaattitestit CI:hin ja PDF:ien tarkistus CI:ssä. *Tehty vaiheessa 3.*

### Vaihe 1: Legitimiteetti ennen lanseerausta (1–3 kuukautta) – hallinto-osat tehty, yhteistyöosat avoinna

Tavoite: manifestilla on taustatuki, ja työnantaja voi allekirjoittaa sen luottavaisin mielin.

- [ ] **Taustayhteisö ja kumppanit.** Pyydetään kommentit ja mieluiten mukaantulo sekä tekijäpuolelta (esim. Teme ja muut alan liitot) että työnantajapuolelta (esim. alan työnantaja- ja toimialajärjestöt). Tavoite on vähintään yksi tekijä- ja yksi työnantajatahon kumppani.
- [ ] **Lausuntokierros:** 5–10 roudaria tai freelanceria ja 3–5 työnantajaa lukevat manifestin ja pohjat. Palaute kirjataan issueiksi.
- [ ] **Juristin tarkistus** sopimuspohjille (työsopimus, keikkasopimus, toimeksiantosopimus, alihankintaliite, talkooselvitys), oikeusheetille, häirintäohjeelle ja version 2.0 lakiviittauksille. Jokaiseen pohjaan "tarkistettu pvm".
- [ ] **Sopimuspohjien lakisisältö:** TSL 2:4 §:n tietovaatimukset (mm. tapaturmavakuutuksen vakuutuslaitos, irtisanomismenettely) ja vaihtelevan työajan ehdot (TSL 1:11) työ- ja keikkasopimusmalliin. Kannattaa tehdä juristin tarkistuksen yhteydessä.
- [x] **Hallintomalli** (`HALLINTO.md`): kuka päättää muutoksista, miten tekijöiden ääni on mukana (esim. ohjausryhmä 50/50), miten versio julkaistaan. *Tehty v1.1: [HALLINTO.md](HALLINTO.md), avoin verkosto ja ohjausryhmämalli.*
- [x] **Allekirjoitus ilman GitHubia:** sähköposti tai yksinkertainen lomake. Allekirjoitus vahvistetaan organisaation domainin sähköpostilla ennen listalle lisäämistä. *Tehty v1.1: GitHub tai sähköposti (oskari@roudaa.fi), vahvistus organisaation osoitteesta.*
- [x] **Rikkomus- ja poistomenettely:** miten tekijä voi ilmoittaa, ettei allekirjoittaja noudata sitoumuksia, ja mitä siitä seuraa (selvityspyyntö → korjausaika → poisto listalta). *Tehty v1.1: luottamuksellinen sähköposti-ilmoitus, ks. HALLINTO.md.*
- [x] **Tietosuoja:** tietosuojaseloste, vastuuhenkilön nimen sijaan rooli tai yleinen yhteysosoite julkisella listalla, logot repoon omiksi tiedostoiksi. *Tehty v1.1: [TIETOSUOJA.md](TIETOSUOJA.md), listalla vain rooli, `logot/`-kansio.*
- [ ] **3–5 pilottitoimijaa** käyvät käyttöönottopolun läpi. Kokemukset kirjataan ja ensimmäiset allekirjoitukset julkaistaan yhdessä.

### Vaihe 2: Manifestin sisältö ✅ julkaistu versioina 2.0 ja 3.0 2026-12-08

Tavoite: manifesti kattaa ne, joita se sanoo suojaavansa, ja sen lupaukset voi todentaa.

- [x] **Uusi sitoumus freelancereista ja toimeksiannoista:** kirjallinen toimeksiantosopimus, maksuaika enintään 14 päivää, peruutuskorvaukset, ei näennäisyrittäjyyttä. Mukaan oma toimeksiantosopimusmalli. *Tehty v1.1 tavoitetason sitoumuksena 10, mukana toimeksiantosopimusmalli.*
- [x] **Lisät ilman TES:iä:** manifestin oma vähimmäistaso tai velvoite nimetä sovellettava TES julkisesti (liittyy sitoumukseen 9). *v2.0: TES tai omat ehdot julkisesti perustasolla, alan TES:n taso tavoitetasolla.*
- [x] **Häirintä ja yhdenvertaisuus** omaksi kohdakseen tai sitoumuksen 7 alle: ohje, ilmoituskanava, käsittelyprosessi. *v2.0: sitoumus 11 ja häirintäohje.*
- [x] **Matkat ja kiertue:** matka-aika, ajoturvallisuus lepoajan jälkeen, majoitus ja ruokailu. *v2.0: sitoumus 3 ja riskienarvioinnin matkaosio.*
- [x] **Alan erityisriskit** riskienarviointipohjaan: kuulo, nostot, korkealla työskentely, yötyö. *v2.0: sitoumus 7 ja riskienarviointi.*
- [x] Porsaanreiät tiukemmiksi: "kannattavassa toiminnassa" täsmennetään, "suosii" muutetaan mitattavaksi (esim. % hankinnoista), julkinen vuosiraportti on **perustasoa** vähintään tiivistelmänä.
- [x] **Perustaso = laki todennettavasti** sanotaan johdannossa ääneen. Tavoitetaso on se, mikä menee lain yli.
- [x] **Mittarit uudistetaan:** nollatavoitteiden sijaan määrä, trendi ja toimenpiteet. Yhteinen 5–8 mittarin ydinjoukko, jonka jokainen raportoi, jotta raportit ovat vertailukelpoisia.
- [x] **Oikeusheetiin** ulkoiset avun kanavat (työsuojeluviranomainen, liitto, luottamusmies) ja ero sen välillä, mitä laki takaa ja mihin organisaatio on sitoutunut. *Tehty vaiheessa 3.*
- [x] **Järjestäytymisvapaus ja edustus:** järjestäytymisvapauden kunnioittaminen sekä luottamusmiehen tai -valtuutetun ja työsuojeluvaltuutetun asema, myös keikkatyössä. *v3.0: sitoumus 12, oikeusheetin kohta 8 ja perehdytysviestin edustajat.*

### Vaihe 3: Työkalut ja tekninen laatu (2–4 kuukautta) – koodiosat tehty

- [x] **Testit:** yksikkötestit työaikalaskurin laskennalle (Node, ilman riippuvuuksia) ja kevyt selaintesti tallennukselle, viennille ja tuonnille. Ajetaan CI:ssä. *Tehty: `tests/sivut.test.js` (jsdom), ajetaan CI:ssä.*
- [x] **PDF-build CI:ssä:** PDF:t generoidaan julkaisun yhteydessä tai CI tarkistaa, että ne vastaavat lähteitä. *Tehty: `scripts/check_pdfs.py` vertaa PDF:ien tekstisisältöä lähteisiin CI:ssä.*
- [x] **Yksi lähde:** CI tarkistaa, että sitoumusten määrä, otsikot ja järjestys, versio sekä taso (*Tavoitetaso.*-merkintä manifestissa ↔ datan tehtävätasot) täsmäävät manifestin, datan ja muutoshistorian välillä.
- [x] **Työaikalaskuri 2.0:** kaksi vuoroa päivässä, kuukausirajan yli jatkuva lepolaskenta ja CSV-vienti.
- [x] **Työaikalaskurin tekijän oma näkymä** ("tarkista oma keikkani"): yksinkertaistettu näkymä, jolla tekijä tarkistaa yhden keikan tai viikon lepoajat ilman koko kuukauden kirjanpitoa. *Tehty: laskurisivun "Tarkista oma keikkasi" (11 h lepo, 35 h viikkovapaa, tauot, 40 h viikko, yö- ja sunnuntaitunnit, kopioitava yhteenveto), linkki tekijän osiosta.*
- [x] **Pienen toimijan polku:** kevyt versio 1–5 hengen tuotantoyhtiöille, joilla ei ole HR:ää. *Tehty: käsikirjan osio "Pienen toimijan polku".*
- [x] **Tekijän näkökulma sivulle:** oma osio roudarille (mitä voin odottaa allekirjoittajalta, miten ilmoitan rikkeestä), nyt sivu puhuttelee vain työnantajaa. *Tehty: sivun osio "Tekijälle" ja oikeusheetiin ulkoiset avun kanavat.*
- [x] **Saavutettavuus, koodiin tehtävät osat:** värikontrastit laskettu (tekstit vähintään 4.5:1, kenttien reunat ja fokus vähintään 3:1 molemmissa teemoissa), näkyvä fokus, ilmoitusten `aria-live`, laskuriin ohituslinkki, `<main>` ja päivä riviotsikoksi, `prefers-reduced-motion`. Vaalea teema ja teemavalitsin (`teema.css`, `teema.js`), oletuksena käyttöjärjestelmän asetus.
- [ ] **Saavutettavuus, käyttäjätestaus:** näppäimistö- ja ruudunlukijatestaus oikeilla laitteilla (VoiceOver, NVDA, TalkBack) ja vaalean teeman silmämääräinen tarkistus.
- [x] **Kieliversiot, osa 1:** manifesti ja tekijän oikeusheet ruotsiksi ja englanniksi (kansainväliset kiertuecrew't), kielilinkit sivulle, CI vertaa käännöksiä suomenkieliseen.
- [ ] **Kieliversiot, osa 2:** käännösten tarkistus äidinkielisellä lukijalla; tarvittaessa interaktiivinen sivu, häirintäohje ja toimeksiantosopimusmalli ruotsiksi ja englanniksi.

### Vaihe 4: Vaikuttavuus (6–12 kuukautta) – työkalut valmiina 2026-12-08

- [x] **Lähtötasokysely tekijöille: kyselypohja.** `templates/tekijakysely` (sitoumuksiin sidotut kysymykset, anonymiteetti- ja raportointiohjeet), tulostaulukko `VAIKUTTAVUUS.md`:ssä.
- [ ] **Lähtötasokysely: toteutus.** Kyselytyökalun valinta, levitys liittojen ja crew-kanavien kautta ja tulosten kirjaus ennen manifestin laajempaa julkistusta.
- [x] **Vuosikatsauksen työkalut:** `data/ydinmittarit.csv`, `scripts/vuosikatsaus.py` (allekirjoittajat, raportointiaste, ydinmittarien mediaanit) ja CI-tarkistus.
- [ ] **Ensimmäinen vuosikatsaus**, kun allekirjoittajat ovat raportoineet ensimmäisen kokonaisen vuotensa.
- [x] **Manifestin päivityskierros** vuosittain hallintomallin mukaisesti. Arvioidaan, mitkä tavoitetason käytännöt nostetaan perustasoon. *Vuosikello ja perustasoon nostamisen ehdot kirjattu HALLINTO.md:hen.*

---

## 4. Mistä tietää, että suunnitelma toimii

| Mittari | Nyt (2026-12-08) | 6 kk | 12 kk |
| --- | --- | --- | --- |
| Taustatahot (tekijä- ja työnantajapuoli) | 0 | ≥ 2 | ≥ 4 |
| Vahvistetut allekirjoittajat | 0 | ≥ 10 | ≥ 30 |
| Julkaistut vuosiraportit | – | – | ≥ 50 % allekirjoittajista |
| Tekijäpalaute: "manifesti näkyy arjessa" | lähtötaso mittaamatta | lähtötaso mitattu | paranee lähtötasosta |
| Avoimet kriittiset bugit | 0 | 0 | 0 |

Seuranta ja vuosikatsaus: [VAIKUTTAVUUS.md](VAIKUTTAVUUS.md).

## 5. Ylläpitäjän linjaukset (2026-12-08)

1. **Omistajuus:** avoin verkosto. Oskari Järvelin ylläpitää toistaiseksi, ja ohjausryhmä (tekijät ja työnantajat tasapuolisesti) kootaan, kun taustatahoja on molemmilta puolilta.
2. **Allekirjoituskanava:** GitHub-lomake ja sähköposti (oskari@roudaa.fi). Allekirjoitus vahvistetaan organisaation omasta osoitteesta.
3. **Julkinen vastuuhenkilö:** listalla näytetään vain rooli. Nimi annetaan ylläpitäjälle sähköpostilla.
4. **Freelancer-sitoumus:** lisätty suoraan versioon 1.1 tavoitetason sitoumuksena 10.
5. **Versio 2.0** julkaistiin suoraan ilman lausuntoaikaa, koska allekirjoittajia ei vielä ollut. Linjaukset: noudatettava TES tai omat lisäehdot kerrotaan julkisesti (perustaso), häirintä ja syrjintä omana sitoumuksena 11, julkinen vuositiivistelmä ydinmittareineen on perustasoa. **Versio 3.0** samoin perustein: järjestäytymisvapaus ja tekijöiden edustus omana sitoumuksena 12.

6. **Kieliversiot:** manifesti ja oikeusheet ruotsiksi ja englanniksi. Suomenkielinen versio on sitova, ja käännökset päivitetään samassa yhteydessä.
7. **Vuosikello:** vuositiivistelmät edellisestä vuodesta 31.3. mennessä, vuosikatsaus huhtikuussa, päivityskierros touko–kesäkuussa ja tekijäkysely loka–marraskuussa. Tavoitetason käytännön nostamisen ehdot perustasoon on kirjattu [HALLINTO.md](HALLINTO.md):hen.

Rekisterinpitäjä tietosuojaselosteessa: Oskari Järvelin.
