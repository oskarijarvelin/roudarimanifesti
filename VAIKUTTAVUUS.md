# Vaikuttavuuden seuranta

Miten tiedetään, muuttaako manifesti alan työoloja. Seuranta perustuu kolmeen lähteeseen, jotka kootaan vuosittain [vuosikatsaukseksi](#vuosikatsaukset).

| Lähde | Mitä kertoo | Kuka tuottaa | Milloin |
| --- | --- | --- | --- |
| Allekirjoittajalista ([ALLEKIRJOITTANEET.md](ALLEKIRJOITTANEET.md)) | Kattavuus: kuinka moni toimija on sitoutunut ja mihin versioon | Ylläpitäjä | Jatkuvasti |
| Vuositiivistelmät ja ydinmittarit ([VUOSIRAPORTIT.md](VUOSIRAPORTIT.md), [data/ydinmittarit.csv](data/ydinmittarit.csv)) | Allekirjoittajien oma raportointi: toteutuvatko sitoumukset | Allekirjoittajat julkaisevat, ylläpitäjä kirjaa luvut | Raportit edellisestä vuodesta 31.3. mennessä |
| Tekijäkysely ([pohja](templates/tekijakysely.pdf)) | Tekijöiden kokemus koko alalla, myös allekirjoittajien ulkopuolella | Ylläpitäjä tai kumppani | Lähtötaso ennen julkistusta, sitten joka loka–marraskuu |

Allekirjoittajien oma raportointi ja tekijöiden kokemus täydentävät toisiaan: jos raporteissa kaikki on kunnossa mutta tekijäkysely kertoo muuta, se on itsessään tärkeä havainto.

## Tavoitteet

Kehityssuunnitelman mittarit (ks. [KEHITYSSUUNNITELMA.md](KEHITYSSUUNNITELMA.md), luku 4):

| Mittari | 6 kk | 12 kk |
| --- | --- | --- |
| Vahvistetut allekirjoittajat | ≥ 10 | ≥ 30 |
| Julkaistut vuosiraportit | – | ≥ 50 % allekirjoittajista |
| Tekijäkysely: "manifesti näkyy arjessa" (kysymys 28, osuus vastauksista 4–5) | lähtötaso mitattu | paranee lähtötasosta |

## Ydinmittareiden kirjaus

Kun allekirjoittaja ilmoittaa vuositiivistelmästään, ylläpitäjä kirjaa sen ydinmittarit tiedostoon `data/ydinmittarit.csv` (puolipiste-erotin, desimaalipilkku tai -piste käy, tyhjä = ei raportoitu). Sarakkeet vastaavat manifestin ydinmittareita:

| Sarake | Ydinmittari |
| --- | --- |
| sopimuskattavuus_pct | 1. Kirjallinen työsopimus tai toimeksianto ennen työn alkua (%) |
| lepopoikkeamat_kpl | 2. Lepoaikapoikkeamat (kpl) |
| ylityosuostumus_pct | 3. Dokumentoidun ylityösuostumuksen kattavuus (%) |
| kyselyn_vastausaste_pct | 4. Työhyvinvointikyselyn vastausaste (%) |
| ilmoitukset_kpl | 5. Palautteet ja häirintäilmoitukset (kpl) |
| tapaturmat_kpl | 6. Työtapaturmat ja läheltä piti -tilanteet (kpl) |
| talkootunnit_ydinrooleissa | 7. Talkootunnit ydinrooleissa (h) |
| maksuaika_keskim_pv | 8. Freelancereiden laskujen maksuaika, keskimäärin (pv) |

Taulukkoon kirjataan vain luvut, jotka allekirjoittaja on itse julkaissut. CI tarkistaa tiedoston muodon (`python3 scripts/vuosikatsaus.py --check`).

## Tekijäkyselyn tulokset

Kirjaa jokaiselta kierrokselta vastaajamäärä sekä keskeisten kysymysten osuus vastauksista 4–5. Kysymykset 13, 15, 22 ja 23 ovat käänteisiä (pienempi on parempi).

| Kysymys | Lähtötaso (vuosi) | Seuraava kierros |
| --- | --- | --- |
| Vastaajia |  |  |
| 5. Ehdot kirjallisesti ennen ensimmäistä vuoroa |  |  |
| 7. Ylityö- ja sunnuntaityökorvaukset maksettiin |  |  |
| 10. Vähintään 11 tunnin lepo vuorojen välissä |  |  |
| 11. Vähintään 35 tunnin viikkovapaa |  |  |
| 13. Ajoa pitkän vuoron jälkeen ilman lepoa (käänteinen) |  |  |
| 15. Talkoolaisia ydinrooleissa (käänteinen) |  |  |
| 17. Epäkohdan esiin tuominen ilman pelkoa |  |  |
| 22. Töissä vaarallisen väsyneenä (käänteinen) |  |  |
| 23. Koettu tai nähty häirintä tai syrjintä (käänteinen) |  |  |
| 24. Tiesi, kenelle häirinnästä ilmoitetaan |  |  |
| 28. Manifesti näkyy arjessa (vain seurantakierrokset) | – |  |

## Vuosikatsaukset

Ylläpitäjä koostaa vuosikatsauksen huhtikuussa, kun edellisen vuoden raportit on kirjattu:

```bash
python3 scripts/vuosikatsaus.py 2027 > vuosikatsaus-2027.md
```

Skripti laskee allekirjoittajat, raportointiasteen ja ydinmittarien mediaanit ja vaihteluvälit. Tekijäkyselyn tulokset ja havainnot lisätään käsin ennen julkaisua. Katsaus on päivityskierroksen ([HALLINTO.md](HALLINTO.md)) lähtöaineisto.

Julkaistut katsaukset:

- Ei vielä katsauksia. Ensimmäinen koostetaan, kun allekirjoittajat ovat raportoineet ensimmäisen kokonaisen vuotensa.
