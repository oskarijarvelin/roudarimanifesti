/*
 * Roudarimanifesti – sitoumusten, mittarien ja tehtävien data.
 *
 * Sivu (index.html) ja työaikalaskuri lukevat tehtävät tästä
 * tiedostosta: muokkaa tehtäviä tähän, ei index.html:iin. Manifestin
 * teksti on tiedostossa roudarimanifesti.md; pidä sitoumusten otsikot
 * samoina molemmissa (CI tarkistaa). Jos sitoumus on manifestissa merkitty
 * *Tavoitetaso.*, sen kaikki tehtävät ovat "dev"; muilla on oltava
 * vähintään yksi "base"-tehtävä (CI tarkistaa).
 *
 * Tehtävän kentät:
 *   id       – pysyvä tunniste (käyttäjien edistyminen tallennetaan tällä);
 *              älä muuta tai käytä uudelleen olemassa olevaa id:tä
 *   label    – lyhyt kuvaus tehtävästä
 *   level    – "base" (perustaso) | "dev" (tavoitetaso)
 *   outcome  – mikä konkreettinen lopputulos syntyy
 *   evidence – mistä toteutuminen näkyy ulkopuoliselle tarkastajalle
 *   owner    – vastaava rooli (ei henkilön nimeä)
 *   cadence  – toistuvuus / aikataulu
 *   template – valmis pohja templates/-kansiosta (valinnainen)
 */
window.MANIFEST_DATA = {
  version: 3,
  manifestVersion: "3.0",
  /* Ydinmittarit, jotka jokainen allekirjoittaja raportoi julkisessa
     vuositiivistelmässä (roudarimanifesti.md, Liittyminen ja seuranta). */
  coreMetrics: [
    "Kirjallisen työsopimuksen tai toimeksiannon kattavuus ennen työn alkua (% työsuhteista ja toimeksiannoista)",
    "Lepoaikapoikkeamat (11 h vuorokausilepo, 35 h viikkolepo): määrä ja toimenpiteet",
    "Ylityötunnit ja dokumentoidun ylityösuostumuksen kattavuus (%)",
    "Työhyvinvointiseuranta: vastausaktiivisuus ja edellisen kauden toimenpiteiden toteuma",
    "Palautteet ja häirintäilmoitukset: määrä, käsittelyaika ja toimenpiteet",
    "Työtapaturmat ja läheltä piti -tilanteet: määrä ja korjaavat toimet",
    "Talkootyö: talkoolaisten määrä ja mahdolliset talkootunnit ydinrooleissa",
    "Freelancereiden laskujen maksuaika (keskimäärin ja pisin, päivinä)"
  ],
  commitments: [
    {
      id: "sopimukset",
      title: "Kirjallinen työsopimus aina ennen työn aloittamista",
      summary: "Suullista sovintoa ei käytetä työsuhteen perustana.",
      metrics: [
        { label: "Kirjallisen sopimuksen kattavuus", target: "100 % työsuhteista, myös yksittäisistä keikoista" },
        { label: "Sopimuksen ajoitus", target: "Sopimus allekirjoitettu ennen ensimmäistä työvuoroa" },
        { label: "Ilman kirjallista sopimusta alkaneet työsuhteet", target: "Määrä raportoidaan, ja jokaisesta kirjataan korjaava toimi" }
      ],
      tasks: [
        {
          id: "sopimukset-mallit",
          label: "Otetaan käyttöön kirjalliset työsopimus- ja keikkasopimusmallit",
          level: "base",
          outcome: "Organisaation vahvistamat työsopimus- ja keikkasopimusmallit, jotka perustuvat liittojen ja Temen mallipohjiin.",
          evidence: "Vahvistetut mallit arkistoitu ja käytössä jokaisessa uudessa työsuhteessa.",
          owner: "HR / toiminnanjohtaja",
          cadence: "Kertaluontoinen, mallit tarkistetaan vuosittain",
          template: "templates/tyosopimusmalli.pdf"
        },
        {
          id: "sopimukset-pakolliset-kohdat",
          label: "Sopimuksen pakolliset kohdat tarkistetaan jokaisessa sopimuksessa",
          level: "base",
          outcome: "Tarkistuslista sopimuksen pakollisista kohdista: työn sisältö, palkka, työaika ja osapuolet.",
          evidence: "Tarkistuslista käytössä; allekirjoitetut sopimukset sisältävät kaikki kohdat.",
          owner: "HR / sopimusten tekijä",
          cadence: "Jokainen uusi sopimus",
          template: "templates/tyosopimusmalli.pdf"
        },
        {
          id: "sopimukset-roolijako",
          label: "Määritellään, kuka organisaatiossa tekee ja hyväksyy sopimukset",
          level: "base",
          outcome: "Kirjallinen roolijako: kuka laatii sopimukset, kuka hyväksyy ja kuka voi sitoa organisaation.",
          evidence: "Roolijako kirjattu henkilöstöohjeeseen tai toimintaohjeeseen.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen, tarkistetaan roolimuutosten yhteydessä"
        },
        {
          id: "sopimukset-perehdytys",
          label: "Perehdytys käydään läpi jokaisen uuden tekijän kanssa",
          level: "base",
          outcome: "Perehdytys, jossa käydään läpi sopimuksen ehdot, palkka ja työaika, leposäännöt, turvallisuus sekä palautekanavat; tekijälle annetaan oikeusheet.",
          evidence: "Perehdytysviestit ja oikeusheet arkistoituna; uusi tekijä osaa nimetä ehtonsa ja oikeutensa.",
          owner: "HR / esihenkilö",
          cadence: "Jokainen uusi tekijä",
          template: "templates/perehdytysviesti.pdf"
        },
        {
          id: "sopimukset-varausprosessi",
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
      metrics: [
        { label: "Palkkakartoituksen tekeminen (tavoitetaso)", target: "Tehty vähintään joka toinen vuosi" },
        { label: "Palkkataso vertailussa", target: "Vähintään alan palkkasuosituksen (esim. Temen suositukset) mukainen" },
        { label: "Lisäkorvausten virheet palkkalaskelmissa", target: "Määrä raportoidaan; virheet oikaistaan takautuvasti" },
        { label: "Noudatettava TES tai omat lisäehdot", target: "Kerrottu julkisesti (sitoumus 9)" }
      ],
      tasks: [
        {
          id: "palkka-palkkakartoitus",
          label: "Tehdään palkkakartoitus kaikista tehtävistä ja verrataan alan suosituksiin",
          level: "dev",
          outcome: "Kartoitus kaikista tehtävistä, johon on verrattu alan palkkasuosituksia (esim. Temen suositukset).",
          evidence: "Kartoitusraportti johtopäätöksineen ja korjaustoimenpiteineen.",
          owner: "Talous + esihenkilöt",
          cadence: "Vähintään joka toinen vuosi"
        },
        {
          id: "palkka-lisien-laskenta",
          label: "Varmistetaan sunnuntai- ja ylityökorvausten sekä TES:n lisien laskenta myös keikka- ja määräaikaissopimuksilla",
          level: "base",
          outcome: "Palkanlaskenta laskee lisät oikein myös keikka- ja määräaikaissopimuksille; laskenta testattu esimerkeillä.",
          evidence: "Palkkalaskelmaesimerkit eri sopimustyypeillä + lisien laskennan tarkastuspöytäkirja.",
          owner: "Talous",
          cadence: "Kertaluontoinen, tarkistetaan TES-muutosten yhteydessä"
        },
        {
          id: "palkka-lisavastuu",
          label: "Sovitaan, miten budjetti-, tiimi- tai esihenkilövastuu nostaa palkkaa",
          level: "base",
          outcome: "Kirjallinen periaate siitä, miten lisävastuu (budjetti, tiiminveto, esihenkilötyö) vaikuttaa palkkaan.",
          evidence: "Periaate kirjattu henkilöstöohjeeseen tai palkkaperiaatteeseen.",
          owner: "Johto",
          cadence: "Kertaluontoinen"
        },
        {
          id: "palkka-palkkaperiaate",
          label: "Julkaistaan sisäinen palkkaperiaate tai palkkahaitari",
          level: "dev",
          outcome: "Sisäinen palkkaperiaate tai palkkahaitari, joka kertoo palkan muodostumisen perusteet.",
          evidence: "Julkaistu dokumentti, jonka jokainen työntekijä löytää.",
          owner: "Johto",
          cadence: "Kertaluontoinen, päivitetään kartoitusten yhteydessä"
        },
        {
          id: "palkka-lisat-ilman-tes",
          label: "Ilman sitovaa TES:iä maksetaan ilta-, yö- ja muut lisät vähintään alan keskeisen TES:n tasolla",
          level: "dev",
          outcome: "Kirjattu lisäkäytäntö, jossa lisien taso on verrattu alan keskeiseen työehtosopimukseen ja on vähintään sen tasoinen.",
          evidence: "Julkaistut lisäehdot ja vertailulaskelma TES:iin.",
          owner: "Talous + johto",
          cadence: "Vuosittain ja TES-muutosten yhteydessä"
        }
      ]
    },
    {
      id: "tyoaika",
      title: "Työaika ja lepo kunnioitetaan",
      summary: "Venyminen ei ole jatkuvuuden ehto, ja ylityö perustuu aina suostumukseen.",
      metrics: [
        { label: "Lepoaikapoikkeamat (11 h / vrk, 35 h / vko)", target: "Määrä, trendi ja toimenpiteet raportoidaan (ydinmittari)" },
        { label: "Dokumentoitu ylityösuostumus", target: "100 % ylityötunneista" },
        { label: "Työaikakirjanpidon kattavuus", target: "100 % henkilöstöstä ja keikkalaisista" },
        { label: "Keskimääräinen työpäivän pituus ruuhkasesongissa", target: "Seurataan ja raportoidaan sisäisesti" },
        { label: "Kiertue- ja matka-ajot", target: "Ajovuorot ja kuljettajien lepo suunniteltu etukäteen jokaisessa ajossa" }
      ],
      tasks: [
        {
          id: "tyoaika-resursointi",
          label: "Suunnitellaan sesonkien henkilöstöresursointi etukäteen niin, ettei jatkuva ylityö ole välttämätön",
          level: "base",
          outcome: "Kausikohtainen resursointisuunnitelma, joka kattaa ruuhkapiikit ja varavuorot.",
          evidence: "Suunnitelma valmis ennen kauden ensimmäistä tuotantoa.",
          owner: "Tuotantopäällikkö",
          cadence: "Ennen jokaista kautta"
        },
        {
          id: "tyoaika-tyoaikakirjanpito",
          label: "Varmistetaan työaikakirjanpito myös keikkalaisille ja raksavuoroille",
          level: "base",
          outcome: "Työaikakirjanpito, joka kattaa kaikki, myös keikkalaiset; lepoaikarikkeet näkyvät siitä suoraan.",
          evidence: "Kirjanpito + kausiraportti lepoaikapoikkeamista ja niille tehdyistä toimenpiteistä.",
          owner: "HR / esihenkilöt",
          cadence: "Jatkuva, kausiraportti kauden päätteeksi",
          template: "templates/tyoaikakirjanpito.pdf"
        },
        {
          id: "tyoaika-ylityokaytanto",
          label: "Sovitaan ylityöneuvottelukäytäntö ja lepoaikojen seuranta tuotannossa",
          level: "base",
          outcome: "Kirjattu käytäntö: miten ylityöstä pyydetään suostumus ja miten lepoajat seurataan tuotannossa.",
          evidence: "Käytäntöohje, joka on osa tuotannon työohjeita.",
          owner: "Tuotantopäällikkö",
          cadence: "Kertaluontoinen, tarkistetaan kausittain"
        },
        {
          id: "tyoaika-vuorolistat",
          label: "Vuorolistat laaditaan vähintään kaksi viikkoa etukäteen",
          level: "dev",
          outcome: "Vuorolistojen julkaisuaika on vähintään kaksi viikkoa ennen vuoron alkua.",
          evidence: "Listojen julkaisupäivämäärät seurattuna koko kauden ajan.",
          owner: "Esihenkilöt",
          cadence: "Koko kauden ajan"
        },
        {
          id: "tyoaika-matkat",
          label: "Suunnitellaan matkat ja kiertueet: ajovuorot, kuljettajien lepo, majoitus ja ruokailu",
          level: "base",
          outcome: "Matka- ja kiertuesuunnitelma, jossa ajovuorot, kuljettajat ja tauot on sovittu ja kukaan ei aja pitkän vuoron tai purun jälkeen ilman riittävää lepoa. Yöpymistä vaativille keikoille majoitus ja ruokailu.",
          evidence: "Matkasuunnitelmat tuotantokohtaisesti; riskienarvioinnin matkaosio täytetty.",
          owner: "Tuotantopäällikkö",
          cadence: "Jokainen kiertue ja matkaa vaativa tuotanto",
          template: "templates/riskienarviointi.pdf"
        },
        {
          id: "tyoaika-matka-aika",
          label: "Korvataan matka-aika sovitusti myös silloin, kun se ei ole työaikaa",
          level: "dev",
          outcome: "Kirjattu matka-aikakäytäntö (esim. tuntikorvaus tai kiinteä matkapäiväraha), joka kerrotaan sopimuksessa.",
          evidence: "Matka-aikakäytäntö sopimusmalleissa; maksetut matka-aikakorvaukset.",
          owner: "Talous + tuotantopäällikkö",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain"
        }
      ]
    },
    {
      id: "talkoot",
      title: "Työ on työtä, talkoot ovat talkoita",
      summary: "Ydinrooleja ei hoideta talkoilla, kun toimija on yritys tai tapahtumassa maksetaan palkkaa muille.",
      metrics: [
        { label: "Talkootyö ydinrooleissa (tuotanto, tekniikka, näyttämö, turvallisuus)", target: "Ei talkoita, kun toimija on yritys tai tapahtumassa maksetaan palkkaa muille; mahdolliset talkootunnit raportoidaan (ydinmittari)" },
        { label: "Talkoovakuutusten ja -ohjeiden kattavuus", target: "100 % talkoolaisista" },
        { label: "Talkootyön ehtojen, vastuiden ja verokohtelun selvitys", target: "Ajantasainen kirjallinen selvitys" }
      ],
      tasks: [
        {
          id: "talkoot-ydinroolit",
          label: "Rajataan ydinroolit, joita ei hoideta talkoilla, kun toimija on yritys tai tapahtumassa maksetaan palkkaa muille",
          level: "base",
          outcome: "Kirjallinen rajaus ydinrooleista (esim. näyttämö, turvallisuus, tuotanto), joita ei koskaan hoideta talkoilla.",
          evidence: "Rajaus dokumenttina ja viestitty talkoolaisille ja vastuuhenkilöille.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain"
        },
        {
          id: "talkoot-vakuutus-vero",
          label: "Selvitetään talkootyön vakuutus- ja verovelvoitteet ja dokumentoidaan käytäntö",
          level: "base",
          outcome: "Kirjallinen selvitys talkootyön vakuutus-, vastuu- ja verokohtelusta.",
          evidence: "Selvitys ajantasalla; tarkistettu vuosittain.",
          owner: "Talous / juridiikka",
          cadence: "Kertaluontoinen, vuosittainen tarkistus",
          template: "templates/talkooselvitys.pdf"
        },
        {
          id: "talkoot-talkoolaisohje",
          label: "Laaditaan talkoolaisille kohtelun ja ohjauksen perusohje",
          level: "base",
          outcome: "Perusohje talkoolaisten kohtelusta, ohjauksesta, vakuutuksesta ja olosuhteista.",
          evidence: "Ohje jaettu jokaiselle talkoolaiselle ennen talkoiden alkua.",
          owner: "Vapaaehtoistoiminnan koordinaattori",
          cadence: "Ennen jokaista talkotapahtumaa",
          template: "templates/talkooselvitys.pdf"
        },
        {
          id: "talkoot-palkallistaminen",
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
      title: "Työhyvinvointia seurataan ja se näkyy teoissa",
      summary: "Manifestin minimisitoumus: vähintään vuosittainen seuranta ja toimenpiteet.",
      metrics: [
        { label: "Työhyvinvointikyselyn toteutus", target: "Vähintään 1 kertaa / vuosi" },
        { label: "Kyselyn vastausaktiivisuus", target: "Yli 60 % henkilöstöstä ja keskeisistä freelancereista" },
        { label: "Sovitut toimenpiteet edellisen seurannan pohjalta", target: "Kirjatut vastuuhenkilöt ja aikataulut" },
        { label: "Toimenpiteiden toteutuma", target: "Raportoitu seuraavassa seurannassa" }
      ],
      tasks: [
        {
          id: "hyvinvointi-kysely",
          label: "Valitaan tai laaditaan työhyvinvointikysely ja aikataulutetaan se vuosittain",
          level: "base",
          outcome: "Vakiintunut kysely, joka lähetetään vuosittain samassa ritmissä (esim. syyskuussa).",
          evidence: "Kyselylinkki + vastausaktiivisuusraportti (tavoite: yli 60 %).",
          owner: "HR / esihenkilöt",
          cadence: "Vuosittain",
          template: "templates/hyvinvointikysely.pdf"
        },
        {
          id: "hyvinvointi-freelancerit",
          label: "Laajennetaan seuranta freelancereihin ja säännöllisiin keikkakumppaneihin",
          level: "base",
          outcome: "Kysely ulotettu keskeisiin freelance- ja keikkakumppaneihin, ei vain palkkalistoilla oleviin.",
          evidence: "Vastaajalista, jossa freelancereiden osuus näkyy.",
          owner: "HR / tuotantopäällikkö",
          cadence: "Vuosittain"
        },
        {
          id: "hyvinvointi-tulosten-kasittely",
          label: "Käsitellään tulokset työyhteisössä avoimesti ja sovitaan toimenpiteet",
          level: "base",
          outcome: "Tulokset käsitelty työyhteisössä; toimenpiteillä nimetty vastuuhenkilö ja aikataulu.",
          evidence: "Toimenpidelista; edellisen kauden toimenpiteiden toteuma raportoitu.",
          owner: "Johto + esihenkilöt",
          cadence: "Kyselyn sulkeutumisesta 14 päivän kuluessa"
        },
        {
          id: "hyvinvointi-psyykkinen-kuormitus",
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
      metrics: [
        { label: "Vastausaika palautteeseen", target: "Enintään 14 päivää" },
        { label: "Palautekanava, jota voi käyttää nimettömästi", target: "Kyllä, kaikille tekijöille; pienessä organisaatiossa ulkopuolinen vastaanottaja tai luotettu kolmas osapuoli" },
        { label: "Ilmoitukset palautteen aiheuttamista vastatoimista (keikkaselvitykset, työtarjonta)", target: "Jokainen selvitetään, ja tulos raportoidaan" }
      ],
      tasks: [
        {
          id: "palaute-kanava",
          label: "Perustetaan palautekanava, jota voi käyttää nimettömästi, ja kerrotaan siitä kaikille tekijöille",
          level: "base",
          outcome: "Palautekanava pystyssä ja viestitty kaikille: palkkalistoilla oleville, freelancereille ja talkoolaisille. Jos organisaatio on niin pieni, ettei nimettömyys toteudu, palaute ohjataan ulkopuoliselle vastaanottajalle.",
          evidence: "Kanava käytössä; viestintä osa perehdytystä ja keikkavahvistuksia.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen; kanavan toimivuus tarkistetaan vuosittain"
        },
        {
          id: "palaute-kasittelyprosessi",
          label: "Sovitaan palautteiden käsittelyprosessi, omistaja ja vastausaika",
          level: "base",
          outcome: "Kirjattu prosessi: kuka käsittelee palautteen, miten ja missä ajassa (tavoite: 14 päivää).",
          evidence: "Prosessikuvaus; toteutuneet vastausajat seurattuina.",
          owner: "Toiminnanjohtaja",
          cadence: "Kertaluontoinen"
        },
        {
          id: "palaute-palauteselvitys",
          label: "Laaditaan vuosittainen palauteselvitys toistuvista ongelmista ja korjauksista",
          level: "base",
          outcome: "Selvitys vuoden palautteista: toistuvat ongelmat, tehdyt korjaukset ja avoimet asiat.",
          evidence: "Selvitys esitelty johtoryhmälle ja viestitty tekijöille.",
          owner: "Toiminnanjohtaja",
          cadence: "Vuosittain"
        },
        {
          id: "palaute-nollatoleranssi",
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
      metrics: [
        { label: "Riskienarviointien kattavuus tapahtumia kohden", target: "100 % tuotannoista" },
        { label: "Työtapaturmat ja läheltä piti -tilanteet", target: "Seuranta ja selvitys jokaisesta" },
        { label: "Perusolosuhteet (vesi, wc, tauko- ja lämpöolosuhteet)", target: "Toteutuu kaikissa tuotannoissa" },
        { label: "Alan erityisriskit (melu, nostot, korkealla työskentely, yötyö)", target: "Käsitelty jokaisessa riskienarvioinnissa" }
      ],
      tasks: [
        {
          id: "turvallisuus-tuotantosuunnitelma",
          label: "Turvallisuus ja tekijöiden perusolosuhteet kirjataan tuotantosuunnitelman pakollisiksi kohdiksi",
          level: "base",
          outcome: "Tuotantosuunnittelupohja, jossa turvallisuus ja perusolosuhteet (vesi, wc, tauotus, lämpö) ovat pakollisia kohtia.",
          evidence: "Pohja käytössä jokaisessa tuotannossa.",
          owner: "Tuotantopäällikkö",
          cadence: "Kertaluontoinen; pohja täytetään joka tuotannolle",
          template: "templates/riskienarviointi.pdf"
        },
        {
          id: "turvallisuus-helleohje",
          label: "Laaditaan helle- ja sääolosuhdeohje tauotuksineen",
          level: "base",
          outcome: "Helle- ja sääolosuhdeohje, jossa tauotus, veden saanti ja lämpösuojat on määritelty kynnysarvoin.",
          evidence: "Ohje julkaistu ja viestitty tuotantotiimeille.",
          owner: "Työturvallisuusvastuuhenkilö",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain ennen kautta",
          template: "templates/helleohje.pdf"
        },
        {
          id: "turvallisuus-turvallisuusvastuu",
          label: "Nimetään turvallisuusvastuu jokaiseen tapahtumaan",
          level: "base",
          outcome: "Jokaiselle tapahtumalle nimetty turvallisuusvastuuhenkilö roolissaan, ei sivutehtävänä.",
          evidence: "Tuotantosuunnitelmat, joissa vastuuhenkilö kirjattuna.",
          owner: "Tuotantopäällikkö",
          cadence: "Joka tapahtuma"
        },
        {
          id: "turvallisuus-erityisriskit",
          label: "Käsitellään riskienarvioinnissa alan erityisriskit: melu, nostot ja kuormat, korkealla työskentely ja riggaus, yötyö",
          level: "base",
          outcome: "Riskienarviointi, jossa erityisriskeille on hallintatoimet: kuulonsuojaimet ja melualueet, nostoapu, pätevät riggarit ja putoamissuojaus sekä yötyön tauotus ja palautuminen.",
          evidence: "Täytetyt riskienarvioinnit erityisriskiosioineen.",
          owner: "Työturvallisuusvastuuhenkilö",
          cadence: "Jokainen tuotanto",
          template: "templates/riskienarviointi.pdf"
        },
        {
          id: "turvallisuus-psykososiaalinen",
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
      metrics: [
        { label: "Alihankkijoille viestitetyt työehtoperiaatteet", target: "100 % uusista sopimuksista" },
        { label: "Hankinnoissa työehdoille asetetut vähimmäisvaatimukset", target: "Kirjattu hankintakriteereihin" },
        { label: "Hankinnat sitoutuneilta kumppaneilta (tavoitetaso)", target: "Osuus hankinnoista (%) raportoidaan vuosittain" }
      ],
      tasks: [
        {
          id: "ketju-alihankintaliite",
          label: "Lisätään työehtoperiaatteet alihankinta- ja palvelusopimusten liitteeksi",
          level: "base",
          outcome: "Työehtoliite, joka liitetään jokaiseen uuteen alihankinta- ja palvelusopimukseen.",
          evidence: "Sopimusmalli päivitetty; sopimuksissa liite käytössä.",
          owner: "Talous / juridiikka",
          cadence: "Kertaluontoinen; liite jokaisessa uudessa sopimuksessa",
          template: "templates/alihankintaliite.pdf"
        },
        {
          id: "ketju-kumppanikeskustelut",
          label: "Keskustellaan manifestista avoimesti tärkeimpien kumppaneiden kanssa",
          level: "base",
          outcome: "Manifesti ja sen periaatteet käyty läpi keskeisten kumppaneiden ja alihankkijoiden kanssa.",
          evidence: "Kumppanilista + keskustelujen muistiinpanot ja päätelmät.",
          owner: "Toiminnanjohtaja",
          cadence: "Vuosittain"
        },
        {
          id: "ketju-hankintakriteerit",
          label: "Kirjataan työehdoille painoarvo hankintakriteereihin ja raportoidaan sitoutuneiden kumppanien osuus hankinnoista",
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
      summary: "Noudatettava TES tai omat ehdot ja vuosittainen tiivistelmä julkisesti.",
      metrics: [
        { label: "Julkinen selvitys noudatettavasta TES:stä tai omista palkka- ja lisäehdoista", target: "Julkaistu ja ajantasainen" },
        { label: "Julkinen vuositiivistelmä ydinmittareineen", target: "Julkaistu vuosittain ja ilmoitettu ylläpitäjälle" }
      ],
      tasks: [
        {
          id: "pelisaannot-tyoehdot-julki",
          label: "Kerrotaan julkisesti, mitä TES:iä noudatetaan, tai omat palkka- ja lisäehdot, jos sitovaa TES:iä ei ole",
          level: "base",
          outcome: "Julkinen ohje tai sivu: noudatettava TES (tai omat palkka- ja lisäehdot), sopimuskäytännöt ja korvausperiaatteet.",
          evidence: "Julkaistu ohje, jonka päiväys ja vastuuhenkilö näkyvät.",
          owner: "Johto + HR",
          cadence: "Kertaluontoinen, päivitetään TES-muutosten yhteydessä"
        },
        {
          id: "pelisaannot-alan-keskustelu",
          label: "Osallistutaan alan yhteiseen keskusteluun työtapojen kehittämisestä",
          level: "base",
          outcome: "Organisaation edustus alan yhteisissä keskusteluissa (foorumit, paneelit, verkostot).",
          evidence: "Osallistumiset listattuna vuosiraportissa.",
          owner: "Toiminnanjohtaja",
          cadence: "Vuosittain"
        },
        {
          id: "pelisaannot-vuosiraportti",
          label: "Julkaistaan vuosittain tiivistelmä manifestin toteutumisesta ydinmittareineen",
          level: "base",
          outcome: "Julkinen vuositiivistelmä: ydinmittarit (määrä, muutos ja toimenpiteet), toteutuneet tehtävät ja seuraavan vuoden tavoitteet.",
          evidence: "Tiivistelmä organisaation verkkosivuilla ja linkki ilmoitettu ylläpitäjälle.",
          owner: "Manifestin vastuuhenkilö",
          cadence: "Vuosittain",
          template: "templates/vuosiraporttipohja.pdf"
        }
      ]
    },
    {
      id: "freelancerit",
      title: "Reilut ehdot myös freelancereille",
      summary: "Ehdot kirjallisesti ennen työtä, ei näennäisyrittäjyyttä; tavoitetasolla laskut 14 päivässä.",
      metrics: [
        { label: "Toimeksiannon keskeiset ehdot kirjallisesti ennen työn alkua", target: "100 % toimeksiannoista" },
        { label: "Freelancereiden laskujen maksuaika", target: "Keskimäärin ja pisin raportoidaan (ydinmittari); tavoitetasolla enintään 14 päivää" },
        { label: "Peruutusehdot sovittu (tavoitetaso)", target: "100 % toimeksiannoista" },
        { label: "Toistuvien toimeksiantojen työsuhdearvio", target: "Tehty vuosittain jokaiselle toistuvalle tekijälle" }
      ],
      tasks: [
        {
          id: "freelancerit-ehdot-kirjallisesti",
          label: "Vahvistetaan toimeksiannon keskeiset ehdot kirjallisesti ennen työn alkua",
          level: "base",
          outcome: "Jokaisesta toimeksiannosta kirjallinen vahvistus (sopimus, tilausvahvistus tai sähköposti): tehtävä, palkkio, aikataulu ja maksuaika.",
          evidence: "Arkistoidut vahvistukset, jotka on päivätty ennen työn alkua.",
          owner: "Tuotantopäällikkö",
          cadence: "Jokainen toimeksianto",
          template: "templates/toimeksiantosopimusmalli.pdf"
        },
        {
          id: "freelancerit-turvallisuusperehdytys",
          label: "Annetaan freelancereille sama turvallisuusperehdytys kuin työntekijöille",
          level: "base",
          outcome: "Freelancerit saavat tuotannon turvallisuusohjeen, riskienarvion ja häirintäohjeen ennen työn alkua.",
          evidence: "Perehdytysviestit, joiden vastaanottajina ovat myös freelancerit.",
          owner: "Tuotantopäällikkö",
          cadence: "Jokainen tuotanto",
          template: "templates/perehdytysviesti.pdf"
        },
        {
          id: "freelancerit-toimeksiantosopimus",
          label: "Otetaan käyttöön kirjallinen toimeksiantosopimus freelancereille",
          level: "dev",
          outcome: "Vahvistettu toimeksiantosopimusmalli, jossa tehtävä, palkkio, aikataulu, maksuaika, peruutusehdot, vakuutukset ja vastuut.",
          evidence: "Malli käytössä; allekirjoitetut toimeksiantosopimukset ennen työn alkua.",
          owner: "Tuotantopäällikkö / talous",
          cadence: "Kertaluontoinen, malli tarkistetaan vuosittain",
          template: "templates/toimeksiantosopimusmalli.pdf"
        },
        {
          id: "freelancerit-maksuaika",
          label: "Maksetaan freelancereiden laskut viimeistään 14 päivän kuluessa",
          level: "dev",
          outcome: "Laskujen käsittely ja hyväksyntä järjestetty niin, että maksuaika on enintään 14 päivää.",
          evidence: "Maksuaikaraportti: keskimääräinen maksuaika ja myöhästyneet laskut.",
          owner: "Talous",
          cadence: "Jatkuva, raportti kausittain"
        },
        {
          id: "freelancerit-peruutukset",
          label: "Sovitaan peruutuskorvauksista kirjallisesti",
          level: "dev",
          outcome: "Peruutusehdot porrastettuna peruutuksen ajankohdan mukaan, kirjattuna jokaiseen toimeksiantoon.",
          evidence: "Peruutusehdot sopimusmallissa; maksetut peruutuskorvaukset kirjattuina.",
          owner: "Tuotantopäällikkö",
          cadence: "Jokainen toimeksianto",
          template: "templates/toimeksiantosopimusmalli.pdf"
        },
        {
          id: "freelancerit-tyosuhdearvio",
          label: "Arvioidaan toistuvat toimeksiannot työsuhteen tunnusmerkkien näkökulmasta",
          level: "base",
          outcome: "Vuosittainen arvio: tehdäänkö toistuvaa työtä tilaajan johdon ja valvonnan alaisena niin, että se pitäisi muuttaa työsuhteeksi.",
          evidence: "Arviomuistio ja tehdyt päätökset (esim. työsuhteeseen siirretyt tekijät).",
          owner: "Johto + HR",
          cadence: "Vuosittain"
        },
        {
          id: "freelancerit-olosuhteet",
          label: "Ulotetaan lepoaikasuunnittelu freelancereihin",
          level: "dev",
          outcome: "Freelancereiden vuorot suunnitellaan samoin lepoaikaperiaattein (11 h / 35 h) kuin työntekijöiden.",
          evidence: "Vuorosuunnitelmat, joissa freelancerit ovat mukana.",
          owner: "Tuotantopäällikkö",
          cadence: "Jokainen tuotanto"
        }
      ]
    },
    {
      id: "yhdenvertaisuus",
      title: "Ei häirintää eikä syrjintää",
      summary: "Kirjallinen ohje, nimetty yhteyshenkilö ja ilmoitusten käsittely ilman vastatoimia.",
      metrics: [
        { label: "Kirjallinen häirintä- ja yhdenvertaisuusohje", target: "Käytössä ja käyty läpi perehdytyksessä kaikkien tekijöiden kanssa" },
        { label: "Nimetty yhteyshenkilö paikan päällä", target: "Jokaisessa tapahtumassa" },
        { label: "Ilmoitusten käsittelyn aloitus", target: "Viipymättä, viimeistään 7 päivän kuluessa" },
        { label: "Häirintäilmoitukset ja toimenpiteet", target: "Määrä, käsittelyaika ja toimenpiteet raportoidaan (ydinmittari)" }
      ],
      tasks: [
        {
          id: "yhdenvertaisuus-ohje",
          label: "Laaditaan kirjallinen häirintä- ja yhdenvertaisuusohje ilmoitus- ja käsittelyprosesseineen",
          level: "base",
          outcome: "Ohje: mikä on häirintää ja syrjintää, miten ilmoitetaan (myös nimettömästi), kuka käsittelee, missä ajassa ja miten ilmoittajaa suojellaan.",
          evidence: "Vahvistettu ohje, jonka päiväys ja vastuuhenkilö näkyvät.",
          owner: "Johto + HR",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain",
          template: "templates/hairintaohje.pdf"
        },
        {
          id: "yhdenvertaisuus-perehdytys",
          label: "Käydään ohje läpi perehdytyksessä työntekijöiden, freelancereiden ja talkoolaisten kanssa",
          level: "base",
          outcome: "Jokainen tekijä tietää, miten häirinnästä ilmoitetaan ja kenen puoleen kääntyä.",
          evidence: "Perehdytysviesti, jossa ohje on liitteenä.",
          owner: "HR / esihenkilöt",
          cadence: "Jokainen uusi tekijä",
          template: "templates/perehdytysviesti.pdf"
        },
        {
          id: "yhdenvertaisuus-yhteyshenkilo",
          label: "Nimetään jokaiseen tapahtumaan yhteyshenkilö, jonka puoleen voi kääntyä paikan päällä",
          level: "base",
          outcome: "Nimetty ja tunnistettava yhteyshenkilö, joka on tekijöiden tiedossa ja tavoitettavissa koko tapahtuman ajan, myös yleisön tai esiintyjien aiheuttamissa tilanteissa.",
          evidence: "Yhteyshenkilö merkitty tuotantosuunnitelmaan ja perehdytysviestiin.",
          owner: "Tuotantopäällikkö",
          cadence: "Jokainen tapahtuma",
          template: "templates/riskienarviointi.pdf"
        },
        {
          id: "yhdenvertaisuus-suunnitelmat",
          label: "Laaditaan lakisääteiset yhdenvertaisuus- ja tasa-arvosuunnitelmat, kun henkilöstöä on vähintään 30",
          level: "base",
          outcome: "Ajantasaiset suunnitelmat, joissa on arvioitu rekrytointi, palkkaus ja tehtävien jako. Pienemmät toimijat kirjaavat yhdenvertaisuuden periaatteet ohjeeseen.",
          evidence: "Suunnitelmat tai ohjeen yhdenvertaisuusosio.",
          owner: "Johto + HR",
          cadence: "Vähintään joka toinen vuosi"
        },
        {
          id: "yhdenvertaisuus-koulutus",
          label: "Koulutetaan esihenkilöt ja tuotantovastaavat häirintätilanteiden käsittelyyn",
          level: "dev",
          outcome: "Esihenkilöt tunnistavat häirinnän, osaavat ottaa ilmoituksen vastaan ja käsitellä sen ohjeen mukaisesti.",
          evidence: "Koulutukseen osallistuneet listattuna.",
          owner: "HR",
          cadence: "Vuosittain ja uusille esihenkilöille"
        },
        {
          id: "yhdenvertaisuus-ulkoinen-kanava",
          label: "Tarjotaan ulkopuolinen ilmoituskanava häirintäilmoituksille",
          level: "dev",
          outcome: "Ilmoituksen voi tehdä organisaation ulkopuoliselle, luotetulle vastaanottajalle, joka välittää sen eteenpäin ilmoittajan suostumuksella.",
          evidence: "Kanavan tiedot ohjeessa ja oikeusheetissä.",
          owner: "Johto",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain"
        }
      ]
    },
    {
      id: "jarjestaytyminen",
      title: "Järjestäytymisvapaus ja tekijöiden edustus",
      summary: "Liittoon kuuluminen ei vaikuta keikkoihin, ja lakisääteiset edustajat valitaan ja tunnetaan.",
      metrics: [
        { label: "Järjestäytymisvapaus kirjattu periaatteisiin", target: "Julkinen ja käyty läpi esihenkilöiden kanssa" },
        { label: "Luottamusmies tai luottamusvaltuutettu ja työsuojeluvaltuutettu", target: "Valittu, kun laki sitä edellyttää" },
        { label: "Edustajien yhteystiedot perehdytyksessä", target: "Kaikille tekijöille, myös keikka- ja määräaikaisille" }
      ],
      tasks: [
        {
          id: "jarjestaytyminen-periaate",
          label: "Kirjataan periaatteisiin, ettei liittoon kuuluminen tai edustajatehtävä vaikuta vuoroihin, keikkatarjontaan, palkkaan tai sopimusten jatkumiseen",
          level: "base",
          outcome: "Kirjattu periaate, jonka esihenkilöt ja keikkojen jakajat tuntevat. Vuoroja ja keikkoja ei jaeta liittojäsenyyden perusteella, eikä sitä kysytä rekrytoinnissa.",
          evidence: "Periaate julkisissa pelisäännöissä tai henkilöstöohjeessa ja merkintä esihenkilöiden perehdytyksestä.",
          owner: "Johto",
          cadence: "Kertaluontoinen, tarkistetaan vuosittain"
        },
        {
          id: "jarjestaytyminen-valinnat",
          label: "Mahdollistetaan lakisääteisten edustajien valinta: luottamusmies tai luottamusvaltuutettu ja työsuojeluvaltuutettu",
          level: "base",
          outcome: "Kun työpaikalla työskentelee säännöllisesti vähintään 10 työntekijää, työsuojeluvaltuutetun valinta on järjestetty. Jos luottamusmiestä ei ole, työntekijöille kerrotaan heidän oikeudestaan valita luottamusvaltuutettu, ja valinnalle annetaan aika ja paikka. Kausityöntekijät otetaan mukaan valintoihin.",
          evidence: "Valintapöytäkirjat tai -ilmoitukset ja edustajien nimet.",
          owner: "Johto + HR",
          cadence: "Toimikausittain ja aina, kun tilanne muuttuu"
        },
        {
          id: "jarjestaytyminen-yhteystiedot",
          label: "Kerrotaan edustajien yhteystiedot perehdytyksessä kaikille tekijöille",
          level: "base",
          outcome: "Jokainen työntekijä, myös keikka- ja määräaikainen, tietää kuka on luottamus- ja työsuojeluedustaja ja miten heidät tavoittaa.",
          evidence: "Perehdytysviesti, jossa edustajien yhteystiedot.",
          owner: "HR / esihenkilöt",
          cadence: "Jokainen uusi tekijä",
          template: "templates/perehdytysviesti.pdf"
        },
        {
          id: "jarjestaytyminen-aika",
          label: "Varmistetaan edustajille aika ja tiedot tehtävien hoitamiseen",
          level: "base",
          outcome: "Edustajilla on sovittu aika tehtäviinsä ja he saavat tiedot, joihin heillä on lain tai TES:n mukaan oikeus (esim. työvuorolistat ja ylityökirjanpito).",
          evidence: "Kirjattu sopimus ajankäytöstä ja tiedonsaannista.",
          owner: "Johto",
          cadence: "Vuosittain"
        },
        {
          id: "jarjestaytyminen-crew-edustaja",
          label: "Sovitaan tekijöiden kanssa, miten keikka-, määräaikaisten ja freelance-tekijöiden ääni kuuluu",
          level: "dev",
          outcome: "Esimerkiksi kausittain valittava crew-edustaja tai yhteinen palaverikäytäntö, joka tavoittaa myös ne, jotka eivät kuulu lakisääteisen edustuksen piiriin.",
          evidence: "Kirjattu käytäntö ja valitun edustajan nimi.",
          owner: "Johto + tekijät",
          cadence: "Jokainen sesonki"
        },
        {
          id: "jarjestaytyminen-yhteistyo",
          label: "Kutsutaan edustajat sesonkisuunnitteluun ja palautteiden käsittelyyn",
          level: "dev",
          outcome: "Edustajat ovat mukana suunnittelemassa työaikoja, resursointia ja työhyvinvoinnin toimenpiteitä ennen sesonkia.",
          evidence: "Kokousmuistiot.",
          owner: "Johto",
          cadence: "Vähintään ennen ja jälkeen sesongin"
        },
        {
          id: "jarjestaytyminen-liitot",
          label: "Annetaan alan liitoille mahdollisuus esittäytyä tekijöille",
          level: "dev",
          outcome: "Liittojen yhteystiedot perehdytysmateriaalissa tai liiton edustajalle tilaisuus kertoa toiminnastaan esimerkiksi sesongin aloituksessa.",
          evidence: "Perehdytysmateriaali tai tilaisuuden ohjelma.",
          owner: "HR",
          cadence: "Vuosittain"
        }
      ]
    }
  ]
};
