/*
 * Roudarimanifesti – sitoumusten, mittarien ja tehtävien data.
 *
 * Tämä tiedosto on sivun (index.html) ja manifestitekstin yhteinen
 * lähde: muokkaa tehtäviä tähän, ei index.html:iin.
 *
 * Tehtävän kentät:
 *   label    – lyhyt kuvaus tehtävästä
 *   level    – "base" (perustaso) | "dev" (tavoitetaso)
 *   outcome  – mikä konkreettinen lopputulos syntyy
 *   evidence – mistä toteutuminen näkyy ulkopuoliselle tarkastajalle
 *   owner    – vastaava rooli (ei henkilön nimeä)
 *   cadence  – toistuvuus / aikataulu
 *   template – valmis pohja templates/-kansiosta (valinnainen)
 */
window.MANIFEST_DATA = {
  version: 2,
  commitments: [
    {
      id: "sopimukset",
      title: "Kirjallinen työsopimus aina ennen työn aloittamista",
      summary: "Suullista sovintoa ei käytetä työsuhteen perustana.",
      levels: ["base"],
      metrics: [
        { label: "Kirjallisen sopimuksen kattavuus", target: "100 % työsuhteista, myös yksittäisistä keikoista" },
        { label: "Sopimuksen ajoitus", target: "Sopimus allekirjoitettu ennen ensimmäistä työvuoroa" },
        { label: "Suullisesti sovittuja työsuhteita", target: "0 kpl / kausi" }
      ],
      tasks: [
        {
          label: "Otetaan käyttöön kirjalliset työsopimus- ja keikkasopimusmallit",
          level: "base",
          outcome: "Organisaation vahvistamat työsopimus- ja keikkasopimusmallit, jotka perustuvat liittojen ja Temen mallipohjiin.",
          evidence: "Vahvistetut mallit arkistoitu ja käytössä jokaisessa uudessa työsuhteessa.",
          owner: "HR / toiminnanjohtaja",
          cadence: "Kertaluontoinen, mallit tarkistetaan vuosittain",
          template: "templates/tyosopimusmalli.pdf"
        },
        {
          label: "Sopimuksen pakolliset kohdat tarkistetaan jokaisessa sopimuksessa",
          level: "base",
          outcome: "Tarkistuslista sopimuksen pakollisista kohdista: työn sisältö, palkka, työaika ja osapuolet.",
          evidence: "Tarkistuslista käytössä; allekirjoitetut sopimukset sisältävät kaikki kohdat.",
          owner: "HR / sopimusten tekijä",
          cadence: "Jokainen uusi sopimus",
          template: "templates/tyosopimusmalli.pdf"
        },
        {
          label: "Määritellään, kuka organisaatiossa tekee ja hyväksyy sopimukset",
          level: "base",
          outcome: "Kirjallinen roolijako: kuka laatii sopimukset, kuka hyväksyy ja kuka voi sitoa organisaation.",
          evidence: "Roolijako kirjattu henkilöstöohjeeseen tai toimintaohjeeseen.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen, tarkistetaan roolimuutosten yhteydessä"
        },
        {
          label: "Perehdytys käydään läpi jokaisen uuden tekijän kanssa",
          level: "base",
          outcome: "Perehdytys, jossa käydään läpi sopimuksen ehdot, palkka ja työaika, leposäännöt, turvallisuus sekä palautekanavat; tekijälle annetaan oikeusheet.",
          evidence: "Perehdytysviestit ja oikeusheet arkistoituna; uusi tekijä osaa nimetä ehtonsa ja oikeutensa.",
          owner: "HR / esihenkilö",
          cadence: "Jokainen uusi tekijä",
          template: "templates/perehdytysviesti.pdf"
        },
        {
          label: "Dokumentoitu rekrytointi- ja keikkavarausprosessi, jossa sopimus on ainoa aloitusehto",
          level: "dev",
          outcome: "Prosessikuvaus keikkavarauksesta, jossa kirjallinen sopimus on ainoa työn aloitusehto ja poikkeamat kirjataan.",
          evidence: "Prosessidokumentti + poikkeamien seuranta (tavoite: 0 suullisesti aloitettua työtä / kausi).",
          owner: "Tuotantopäällikkö",
          cadence: "Kertaluontoinen, poikkeamat katselmoidaan kausittain"
        }
      ]
    },
    {
      id: "palkka",
      title: "Reilu palkka todelliseen työhön perustuen",
      summary: "Lisävastuu neuvotellaan osaksi palkkaa, ja lisät maksetaan kaikille.",
      levels: ["base", "dev"],
      metrics: [
        { label: "Palkkakartoituksen tekeminen", target: "Tehty vähintään joka toinen vuosi" },
        { label: "Palkkataso vertailussa", target: "Vähintään alan palkkasuosituksen (esim. TEME) mukainen" },
        { label: "Lisäkorvausten virhepuosuus palkkalaskelmissa", target: "0 virhettä tarkastusjakson aikana" }
      ],
      tasks: [
        {
          label: "Tehdään palkkakartoitus kaikista tehtävistä ja verrataan alan suosituksiin",
          level: "base",
          outcome: "Kartoitus kaikista tehtävistä, johon on verrattu alan palkkasuosituksia (esim. TEME).",
          evidence: "Kartoitusraportti johtopäätöksineen ja korjaustoimenpiteineen.",
          owner: "Talous + esihenkilöt",
          cadence: "Vähintään joka toinen vuosi"
        },
        {
          label: "Varmistetaan ilta-, yö-, sunnuntai- ja ylityölisien laskenta myös keikka- ja määräaikaissopimuksilla",
          level: "base",
          outcome: "Palkanlaskenta laskee lisät oikein myös keikka- ja määräaikaissopimuksille; laskenta testattu esimerkeillä.",
          evidence: "Palkkalaskelmaesimerkit eri sopimustyypeillä + lisien laskennan tarkastuspöytäkirja.",
          owner: "Talous",
          cadence: "Kertaluontoinen, tarkistetaan TES-muutosten yhteydessä"
        },
        {
          label: "Sovitaan, miten budjetti-, tiimi- tai esihenkilövastuu nostaa palkkaa",
          level: "base",
          outcome: "Kirjallinen periaate siitä, miten lisävastuu (budjetti, tiiminveto, esihenkilötyö) vaikuttaa palkkaan.",
          evidence: "Periaate kirjattu henkilöstöohjeeseen tai palkkaperiaatteeseen.",
          owner: "Johto",
          cadence: "Kertaluontoinen"
        },
        {
          label: "Julkaistaan sisäinen palkkaperiaate tai palkkahaitari",
          level: "dev",
          outcome: "Sisäinen palkkaperiaate tai palkkahaitari, joka kertoo palkan muodostumisen perusteet.",
          evidence: "Julkaistu dokumentti, jonka jokainen työntekijä löytää.",
          owner: "Johto",
          cadence: "Kertaluontoinen, päivitetään kartoitusten yhteydessä"
        }
      ]
    },
    {
      id: "tyoaika",
      title: "Työaika ja lepo kunnioitetaan",
      summary: "Venyminen ei ole jatkuvuuden ehto, ja ylityö perustuu aina suostumukseen.",
      levels: ["base"],
      metrics: [
        { label: "Lepoaikarikkeet (11 h / vrk, 35 h / vko)", target: "0 kpl / kausi" },
        { label: "Dokumentoitu ylityösuostumus", target: "100 % ylityötunneista" },
        { label: "Työaikakirjanpidon kattavuus", target: "100 % henkilöstöstä ja keikkalaisista" },
        { label: "Keskimääräinen työpäivän pituus ruuhkasesongissa", target: "Seurataan ja raportoidaan sisäisesti" }
      ],
      tasks: [
        {
          label: "Suunnitellaan sesonkien henkilöstöresursointi etukäteen niin, ettei jatkuva ylityö ole välttämätön",
          level: "base",
          outcome: "Kausikohtainen resursointisuunnitelma, joka kattaa ruuhkapiikit ja varavuorot.",
          evidence: "Suunnitelma valmis ennen kauden ensimmäistä tuotantoa.",
          owner: "Tuotantopäällikkö",
          cadence: "Ennen jokaista kautta"
        },
        {
          label: "Varmistetaan työaikakirjanpito myös keikkalaisille ja raksavuoroille",
          level: "base",
          outcome: "Työaikakirjanpito, joka kattaa kaikki, myös keikkalaiset; lepoaikarikkeet näkyvät siitä suoraan.",
          evidence: "Kirjanpito + kausiraportti lepoaikarikkeistä (tavoite: 0).",
          owner: "HR / esihenkilöt",
          cadence: "Jatkuva, kausiraportti kauden päätteeksi",
          template: "templates/tyoaikakirjanpito.pdf"
        },
        {
          label: "Sovitaan ylityöneuvottelukäytäntö ja lepoaikojen seuranta tuotannossa",
          level: "base",
          outcome: "Kirjattu käytäntö: miten ylityöstä pyydetään suostumus ja miten lepoajat seurataan tuotannossa.",
          evidence: "Käytäntöohje, joka on osa tuotannon työohjeita.",
          owner: "Tuotantopäällikkö",
          cadence: "Kertaluontoinen, tarkistetaan kausittain"
        },
        {
          label: "Vuorolistat laaditaan vähintään kaksi viikkoa etukäteen",
          level: "dev",
          outcome: "Vuorolistojen julkaisuaika on vähintään kaksi viikkoa ennen vuoron alkua.",
          evidence: "Listojen julkaisupäivämäärät seurattuna koko kauden ajan.",
          owner: "Esihenkilöt",
          cadence: "Koko kauden ajan"
        }
      ]
    },
    {
      id: "talkoot",
      title: "Työ on työtä, talkoot ovat talkoita",
      summary: "Kannattavassa toiminnassa ydinhenkilöstöä ei korvata palkattomalla työllä.",
      levels: ["base"],
      metrics: [
        { label: "Palkatonta työtä ydinrooleissa (näyttämö, turvallisuus, tuotanto)", target: "0 tuntia" },
        { label: "Talkoovakuutusten ja -ohjeiden kattavuus", target: "100 % talkoolaisista" },
        { label: "Talkootyön ehtojen, vastuiden ja verokohtelun selvitys", target: "Ajantasainen kirjallinen selvitys" }
      ],
      tasks: [
        {
          label: "Rajataan, mitä tehtäviä ei koskaan hoideta talkoilla tuottavassa toiminnassa",
          level: "base",
          outcome: "Kirjallinen rajaus ydinrooleista (esim. näyttämö, turvallisuus, tuotanto), joita ei koskaan hoideta talkoilla.",
          evidence: "Rajaus dokumenttina ja viestitty talkoolaisille ja vastuuhenkilöille.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain"
        },
        {
          label: "Selvitetään talkootyön vakuutus- ja verovelvoitteet ja dokumentoidaan käytäntö",
          level: "base",
          outcome: "Kirjallinen selvitys talkootyön vakuutus-, vastuu- ja verokohtelusta.",
          evidence: "Selvitys ajantasalla; tarkistettu vuosittain.",
          owner: "Talous / juridiikka",
          cadence: "Kertaluontoinen, vuosittainen tarkistus",
          template: "templates/talkooselvitys.pdf"
        },
        {
          label: "Laaditaan talkoolaisille kohtelun ja ohjauksen perusohje",
          level: "base",
          outcome: "Perusohje talkoolaisten kohtelusta, ohjauksesta, vakuutuksesta ja olosuhteista.",
          evidence: "Ohje jaettu jokaiselle talkoolaiselle ennen talkoiden alkua.",
          owner: "Vapaaehtoistoiminnan koordinaattori",
          cadence: "Ennen jokaista talkotapahtumaa",
          template: "templates/talkooselvitys.pdf"
        },
        {
          label: "Arvioidaan vuosittain, mitkä talkoitehtävät pitäisi muuttaa palkallisiksi",
          level: "dev",
          outcome: "Vuosiarvio, jossa jokainen säännöllinen talkoitehtävä arvioidaan palkallistamisen näkökulmasta.",
          evidence: "Arvio + tehdyt päätökset kirjattuina.",
          owner: "Johto",
          cadence: "Vuosittain"
        }
      ]
    },
    {
      id: "hyvinvointi",
      title: "Työhyvinvointia seurataan ja sen näkyy teoissa",
      summary: "Manifestin minimisitoumus: vähintään vuosittainen seuranta ja toimenpiteet.",
      levels: ["base"],
      metrics: [
        { label: "Työhyvinvointikyselyn toteutus", target: "Vähintään 1 kertaa / vuosi" },
        { label: "Kyselyn vastausaktiivisuus", target: "Yli 60 % henkilöstöstä ja keskeisistä freelancereista" },
        { label: "Sovitut toimenpiteet edellisen seurannan pohjalta", target: "Kirjatut vastuuhenkilöt ja aikataulut" },
        { label: "Toimenpiteiden toteutuma", target: "Raportoitu seuraavassa seurannassa" }
      ],
      tasks: [
        {
          label: "Valitaan tai laaditaan työhyvinvointikysely ja aikataulutetaan se vuosittain",
          level: "base",
          outcome: "Vakiintunut kysely, joka lähetetään vuosittain samassa ritmissä (esim. syyskuussa).",
          evidence: "Kyselylinkki + vastausaktiivisuusraportti (tavoite: yli 60 %).",
          owner: "HR / esihenkilöt",
          cadence: "Vuosittain",
          template: "templates/hyvinvointikysely.pdf"
        },
        {
          label: "Laajennetaan seuranta freelancereihin ja säännöllisiin keikkakumppaneihin",
          level: "base",
          outcome: "Kysely ulotettu keskeisiin freelance- ja keikkakumppaneihin, ei vain palkkalistoilla oleviin.",
          evidence: "Vastaajalista, jossa freelancereiden osuus näkyy.",
          owner: "HR / tuotantopäällikkö",
          cadence: "Vuosittain"
        },
        {
          label: "Käsitellään tulokset työyhteisössä avoimesti ja sovitaan toimenpiteet",
          level: "base",
          outcome: "Tulokset käsitelty työyhteisössä; toimenpiteillä nimetty vastuuhenkilö ja aikataulu.",
          evidence: "Toimenpidelista; edellisen kauden toimenpiteiden toteuma raportoitu.",
          owner: "Johto + esihenkilöt",
          cadence: "Kyselyn sulkeutumisesta 14 päivän kuluessa"
        },
        {
          label: "Seurataan myös psyykkistä kuormitusta ja yksin työskentelyn tukea (esim. TTL:n mallit)",
          level: "dev",
          outcome: "Psyykkisen kuormituksen ja yksintyöskentelyn olosuhteet kiinteä osa seurantaa (ristiinviittaus sitoumukseen 7).",
          evidence: "Kyselyn sisältö + psykososiaalisen riskienarvioinnin toimenpiteet.",
          owner: "HR / työturvallisuusvastuuhenkilö",
          cadence: "Vuosittain"
        }
      ]
    },
    {
      id: "palaute",
      title: "Palautekanava, joka toimii kaikilla tasoilla",
      summary: "Epäkohtia voi tuoda esiin ilman seuraamuksia.",
      levels: ["base"],
      metrics: [
        { label: "Vastausaika palautteeseen", target: "Enintään 14 päivää" },
        { label: "Anonyymin palautuskanavan olemassaolo", target: "Kyllä, kaikille tekijöille" },
        { label: "Keikkaselvityksiin tai työtarjontaan liittyvät seuraukset palautteesta", target: "0 havaintoa" }
      ],
      tasks: [
        {
          label: "Perustetaan anonyymi palautekanava ja kerrotaan siitä kaikille tekijöille",
          level: "base",
          outcome: "Anonyymi palautekanava pystyssä ja viestitty kaikille: palkkalistoilla oleville, freelancereille ja talkoolaisille.",
          evidence: "Kanava käytössä; viestintä osa perehdytystä ja keikkavahvistuksia.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen; kanavan toimivuus tarkistetaan vuosittain"
        },
        {
          label: "Sovitaan palautteiden käsittelyprosessi, omistaja ja vastausaika",
          level: "base",
          outcome: "Kirjattu prosessi: kuka käsittelee palautteen, miten ja missä ajassa (tavoite: 14 päivää).",
          evidence: "Prosessikuvaus; toteutuneet vastausajat seurattuina.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen"
        },
        {
          label: "Laaditaan vuosittainen palauteselvitys toistuvista ongelmista ja korjauksista",
          level: "base",
          outcome: "Selvitys vuoden palautteista: toistuvat ongelmat, tehdyt korjaukset ja avoimet asiat.",
          evidence: "Selvitys esitelty johtoryhmälle ja viestitty tekijöille.",
          owner: "Toiminnanjohtaja",
          cadence: "Vuosittain"
        },
        {
          label: "Määritellään ja seurataan nollatoleranssi palautteen aiheuttamille vastatoimille",
          level: "dev",
          outcome: "Kirjattu nollatoleranssikäytäntö palautteen aiheuttamille vastatoimille keikkaselvityksissä ja työtarjonnassa.",
          evidence: "Käytäntö; havaintojen seuranta (tavoite: 0 havaintoa).",
          owner: "Johto",
          cadence: "Kertaluontoinen, havainnot katselmoidaan kausittain"
        }
      ]
    },
    {
      id: "turvallisuus",
      title: "Turvallisuus ja jaksaminen osana tuotantoa",
      summary: "Työturvallisuus ja palautuminen suunnitellaan, eikä korjata jälkikäteen.",
      levels: ["base", "dev"],
      metrics: [
        { label: "Riskienarviointien kattavuus tapahtumia kohden", target: "100 % tuotannoista" },
        { label: "Työtapaturmat ja läheltä piti -tilanteet", target: "Seuranta ja selvitys jokaisesta" },
        { label: "Perusolosuhteet (vesi, wc, tauko- ja lämpöolosuhteet)", target: "Toteutuu kaikissa tuotannoissa" }
      ],
      tasks: [
        {
          label: "Turvallisuus ja tekijöiden perusolosuhteet kirjataan tuotantosuunnitelman pakollisiksi kohdiksi",
          level: "base",
          outcome: "Tuotantosuunnittelupohja, jossa turvallisuus ja perusolosuhteet (vesi, wc, tauotus, lämpö) ovat pakollisia kohtia.",
          evidence: "Pohja käytössä jokaisessa tuotannossa.",
          owner: "Tuotantopäällikkö",
          cadence: "Kertaluontoinen; pohja täytetään joka tuotannolle",
          template: "templates/riskienarviointi.pdf"
        },
        {
          label: "Laaditaan helle- ja sääolosuhdeohje tauotuksineen",
          level: "base",
          outcome: "Helle- ja sääolosuhdeohje, jossa tauotus, veden saanti ja lämpösuojat on määritelty kynnysarvoin.",
          evidence: "Ohje julkaistu ja viestitty tuotantotiimeille.",
          owner: "Työturvallisuusvastuuhenkilö",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain ennen kautta",
          template: "templates/helleohje.pdf"
        },
        {
          label: "Nimetään turvallisuusvastuu jokaiseen tapahtumaan",
          level: "base",
          outcome: "Jokaiselle tapahtumalle nimetty turvallisuusvastuuhenkilö roolissaan, ei sivutehtävänä.",
          evidence: "Tuotantosuunnitelmat, joissa vastuuhenkilö kirjattuna.",
          owner: "Tuotantopäällikkö",
          cadence: "Joka tapahtuma"
        },
        {
          label: "Arvioidaan psykososiaalista kuormitusta osana hyvinvointiseurantaa",
          level: "dev",
          outcome: "Psykososiaalinen kuormitus arvioitu osana hyvinvointiseurantaa (ristiinviittaus sitoumukseen 5).",
          evidence: "Riskienarviointi, jossa psykososiaalinen osio täytetty.",
          owner: "Työturvallisuusvastuuhenkilö + HR",
          cadence: "Vuosittain"
        }
      ]
    },
    {
      id: "ketju",
      title: "Vastuu koko ketjusta",
      summary: "Hintakilpailua ei ajeta työntekijöiden ehdoilla.",
      levels: ["base", "dev"],
      metrics: [
        { label: "Alihankkijoille viestitetyt työehtoperiaatteet", target: "100 % uusista sopimuksista" },
        { label: "Hankinnoissa työehdoille asetetut vähimmäisvaatimukset", target: "Kirjattu hankintakriteereihin" }
      ],
      tasks: [
        {
          label: "Lisätään työehtoperiaatteet alihankinta- ja palvelusopimusten liitteeksi",
          level: "base",
          outcome: "Työehtoliite, joka liitetään jokaiseen uuteen alihankinta- ja palvelusopimukseen.",
          evidence: "Sopimusmalli päivitetty; sopimuksissa liite käytössä.",
          owner: "Talous / juridiikka",
          cadence: "Kertaluontoinen; liite jokaisessa uudessa sopimuksessa",
          template: "templates/alihankintaliite.pdf"
        },
        {
          label: "Keskustellaan manifestista avoimesti tärkeimpien kumppaneiden kanssa",
          level: "base",
          outcome: "Manifesti ja sen periaatteet käyty läpi keskeisten kumppaneiden ja alihankkijoiden kanssa.",
          evidence: "Kumppanlista + keskustelujen muistiinpanot ja päätelmät.",
          owner: "Toiminnanjohtaja",
          cadence: "Vuosittain"
        },
        {
          label: "Suositaan hankinnoissa sitoutuneita toimijoita ja vältetään vain hintaa painottavia kilpailutuksia",
          level: "dev",
          outcome: "Hankintakriteerit päivitetty: työehtoperiaatteet painoarvoltaan vähintään yhtä tärkeitä kuin hinta.",
          evidence: "Päivitetty hankintaohje; kilpailutusasiakirjat.",
          owner: "Talous / hankinta",
          cadence: "Kertaluontoinen"
        }
      ]
    },
    {
      id: "pelisaannot",
      title: "Pelisäännöt julki",
      summary: "Toimija kertoo avoimesti, millä ehdoilla se työllistää.",
      levels: ["base", "dev"],
      metrics: [
        { label: "Julkinen selvitys sovellettavista työehdoista (TES, sopimuskäytännöt)", target: "Julkaistu ja ajantasainen" },
        { label: "Vuosiselvitys manifestin toteutumisesta", target: "Julkaistu vähintään sisäisesti" }
      ],
      tasks: [
        {
          label: "Julkaistaan työntekijäohje tai sivusto, jossa kerrotaan sovellettavat työehdot ja korvausperiaatteet",
          level: "base",
          outcome: "Julkinen ohje tai sivu: sovellettava TES, sopimuskäytännöt ja korvausperiaatteet.",
          evidence: "Julkaistu ohje, jonka päiväys ja vastuuhenkilö näkyvät.",
          owner: "Johto + HR",
          cadence: "Kertaluontoinen, päivitetään TES-muutosten yhteydessä"
        },
        {
          label: "Osallistutaan alan yhteiseen keskusteluun työtapojen kehittämisestä",
          level: "base",
          outcome: "Organisaation edustus alan yhteisissä keskusteluissa (foorumit, paneelit, verkostot).",
          evidence: "Osallistumiset listattuna vuosiraportissa.",
          owner: "Toiminnanjohtaja",
          cadence: "Vuosittain"
        },
        {
          label: "Julkaistaan vuosittainen edistymisraportti manifestin toteutumisesta",
          level: "dev",
          outcome: "Vuosiraportti, joka kokoaa toteutuneet tehtävät, mittarit ja seuraavan vuoden toimenpiteet.",
          evidence: "Julkaistu raportti (vähintään sisäisesti); pohja sivun vuosiraportti-työkalusta.",
          owner: "Manifestin vastuuhenkilö",
          cadence: "Vuosittain"
        }
      ]
    }
  ]
};
