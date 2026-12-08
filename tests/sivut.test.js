/*
 * Roudarimanifestin sivujen testit (index.html ja tyoaikalaskuri.html).
 * Ajetaan jsdomissa ilman selainta: npm ci && npm test
 */
const { JSDOM, VirtualConsole } = require("jsdom");
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const data = fs.readFileSync(path.join(ROOT, "manifest-data.js"), "utf8");
const teema = fs.readFileSync(path.join(ROOT, "teema.js"), "utf8");
let fails = 0;
const ok = (c, m) => { console.log((c ? "OK   " : "FAIL ") + m); if (!c) fails++; };

/* jsdom ei toteuta navigointia (mailto, lataukset, reload); niistä tulevat virheet ohitetaan. */
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => { if (!/Not implemented: navigation/.test(e.message)) console.error(e); });
vc.on("error", (e) => console.error(e));

function load(file, { seed, hash = "", confirm = true, sigsMd = null, theme = null } = {}) {
  let html = fs.readFileSync(path.join(ROOT, file), "utf8");
  html = html.replace('<script src="manifest-data.js"></script>', "<script>" + data + "</script>");
  html = html.replace('<script src="teema.js"></script>', "<script>" + teema + "</script>");
  const dom = new JSDOM(html, {
    virtualConsole: vc,
    url: "http://localhost/" + file + hash,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(w) {
      if (seed) w.localStorage.setItem("roudarimanifesti-v2", JSON.stringify(seed));
      if (theme) w.localStorage.setItem("roudarimanifesti-teema", theme);
      w.confirm = () => confirm;
      w.print = () => {};
      w.open = () => {};
      w.fetch = sigsMd === null ? undefined : () => Promise.resolve({ ok: true, text: () => Promise.resolve(sigsMd) });
      w.URL.createObjectURL = (b) => { w.__blob = b; return "blob:x"; };
      w.URL.revokeObjectURL = () => {};
    }
  });
  return dom.window;
}
const LS = (w) => JSON.parse(w.localStorage.getItem("roudarimanifesti-v2"));
const wt = { active: "2026-12", months: { "2026-12": { name: "Testi", aw: "40", am: "", rows: { "1": { s: "08:00", e: "16:00", b: "" } } } } };

(async () => {
  // A: migraatio ja työaikadatan säilyminen
  let w = load("index.html", { seed: { tasks: { "palkka-t0": { done: true, date: "2026-11-01", owner: "A" }, "ketju-t2": { done: true, date: "", owner: "" } }, open: [], sigs: [], worktime: wt } });
  w.document.querySelector(".commit-head").click();
  let st = LS(w);
  ok(st.worktime && st.worktime.months["2026-12"].name === "Testi", "työaikadata säilyy etusivun tallennuksessa");
  ok(st.schema === 3 && st.tasks["palkka-palkkakartoitus"].done && st.tasks["ketju-hankintakriteerit"].done && !st.tasks["palkka-t0"], "vanhat avaimet muunnettu pysyviksi id:iksi");
  ok(w.document.getElementById("palkka-palkkakartoitus").checked, "migratoitu tehtävä näkyy ruksattuna");
  ok(w.document.querySelector("h3.commit-heading > button.commit-head") && !w.document.querySelector("button h3"), "otsikko-painike rakenne kunnossa");
  ok(w.document.querySelectorAll("#sigForm label.sr-only").length === 4, "allekirjoituslomakkeen kentillä on labelit");
  // vienti sisältää työaikadatan
  w.document.getElementById("btnExport").click();
  const exp = JSON.parse(await new Promise((res) => { const fr = new w.FileReader(); fr.onload = () => res(fr.result); fr.readAsText(w.__blob); }));
  ok(exp.worktime && exp.worktime.months["2026-12"], "vienti sisältää työaikadatan");
  // nollaus säilyttää työaikadatan
  w.document.getElementById("btnReset").click();
  st = LS(w);
  ok(Object.keys(st.tasks).length === 0 && st.worktime.months["2026-12"], "nollaus tyhjentää tehtävät mutta säilyttää työaikadatan");

  // B: jakolinkki
  const shared = Buffer.from(JSON.stringify({ tasks: { "sopimukset-t0": { done: true } }, sigs: [] })).toString("base64");
  const own = { schema: 3, tasks: { "talkoot-ydinroolit": { done: true } }, open: [], sigs: [], worktime: wt };
  w = load("index.html", { seed: own, hash: "#tila=" + shared, confirm: false });
  st = LS(w);
  ok(st.tasks["talkoot-ydinroolit"] && !st.tasks["sopimukset-mallit"], "jakolinkki ei korvaa omaa tilaa ilman hyväksyntää");
  ok(!w.location.hash, "jakolinkin hash poistetaan osoitteesta");
  w = load("index.html", { seed: own, hash: "#tila=" + shared, confirm: true });
  st = LS(w);
  ok(st.tasks["sopimukset-mallit"] && !st.tasks["talkoot-ydinroolit"] && st.worktime.months["2026-12"], "hyväksytty jakolinkki korvaa tehtävät, työaikadata säilyy");
  ok(w.document.getElementById("sopimukset-mallit").checked, "jakolinkin tila näkyy heti ilman uudelleenlatausta");

  // C: julkinen allekirjoittajalista
  const md = fs.readFileSync(path.join(ROOT, "ALLEKIRJOITTANEET.md"), "utf8").replace("| | | | | |",
    '| <img src="logot/esimerkki-oy.svg" height="28" alt="Esim"> | Esimerkki Oy | Toiminnanjohtaja | 2026-12-01 | 1.1 |\n| <img src="http://evil.example/x.png"> | <b>Toinen</b> | Tuottaja | 2026-12-02 | 1.0 |');
  w = load("index.html", { seed: { schema: 3, tasks: {}, open: [], sigs: [{ org: "Oma Oy", person: "", date: "2026-12-08" }], worktime: wt }, sigsMd: md });
  await new Promise((r) => setTimeout(r, 50));
  const rows = [...w.document.querySelectorAll("#sigBody tr")].map((tr) => [...tr.children].map((td) => td.textContent));
  ok(rows.length === 2 && rows[0][1] === "Esimerkki Oy" && rows[0][2] === "Toiminnanjohtaja" && rows[0][4] === "1.1", "julkinen lista luetaan ALLEKIRJOITTANEET.md:stä (rooli, versio)");
  ok(w.document.querySelectorAll("#sigBody tr").length === 2, "listalta poistettujen osio ei sekoitu taulukkoon");
  const imgs = [...w.document.querySelectorAll("#sigBody img")].map((i) => i.src);
  ok(imgs.length === 1 && imgs[0].endsWith("/logot/esimerkki-oy.svg"), "logot/-kansion logo näytetään, http-logo ei");
  ok(rows[1][1] === "<b>Toinen</b>" && !w.document.querySelector("#sigBody b"), "toimijan nimi näytetään tekstinä, ei HTML:nä");
  ok(!w.document.getElementById("pendingSigs").hidden && w.document.getElementById("pendingSigs").textContent.includes("Oma Oy"), "oma ilmoitus näkyy erikseen käsittelyä odottavana");
  w = load("index.html", { seed: { schema: 3, tasks: {}, open: [], sigs: [], worktime: wt }, sigsMd: fs.readFileSync(path.join(ROOT, "ALLEKIRJOITTANEET.md"), "utf8") });
  await new Promise((r) => setTimeout(r, 50));
  ok(w.document.querySelector("#sigBody").textContent.includes("Ole ensimmäinen"), "tyhjä julkinen lista: 'Ole ensimmäinen'");

  // E: allekirjoituslomake
  w = load("index.html", { seed: { schema: 3, tasks: {}, open: [], sigs: [], worktime: wt } });
  let opened = null; w.open = (u) => { opened = u; };
  const doc = w.document;
  doc.getElementById("sigOrg").value = "Testi Oy"; doc.getElementById("sigRole").value = "Tuottaja";
  doc.querySelector('#sigForm button[value="github"]').click();
  ok(opened && opened.includes("role=Tuottaja") && opened.includes("version=3.0") && !opened.includes("person="), "GitHub-lomake esitäytetään roolilla ja versiolla");
  ok(LS(w).sigs[0].role === "Tuottaja" && LS(w).sigs[0].channel === "github", "ilmoitus tallentuu odottavaksi");
  doc.getElementById("sigOrg").value = "Posti Oy"; doc.getElementById("sigRole").value = "HR";
  doc.querySelector('#sigForm button[value="email"]').click();
  ok(LS(w).sigs[1] && LS(w).sigs[1].channel === "email", "sähköpostireitti tallentaa ilmoituksen");
  ok(w.document.querySelector('meta[name="description"]').content.includes("12 sitoumusta") && doc.querySelectorAll(".commit").length === 12, "sivulla 12 sitoumusta");
  const lv = (i) => [...doc.querySelectorAll(".commit")[i].querySelectorAll(".level")].map((e) => e.textContent).join("+");
  ok(lv(9) === "Perustaso+Tavoitetaso" && lv(10) === "Perustaso+Tavoitetaso" && lv(11) === "Perustaso+Tavoitetaso", "sitoumuksilla 10–12 on perus- ja tavoitetaso (" + lv(9) + ", " + lv(10) + ", " + lv(11) + ")");
  ok(/Ei häirintää/.test(doc.querySelectorAll(".commit")[10].textContent), "sitoumus 11 on häirintä ja syrjintä");
  ok(/Järjestäytymisvapaus/.test(doc.querySelectorAll(".commit")[11].textContent), "sitoumus 12 on järjestäytymisvapaus");
  ok(doc.getElementById("manifestVersion").textContent === "Versio 3.0", "versio 3.0 näkyy sivulla");
  doc.getElementById("btnReport").click();
  ok(doc.querySelectorAll("#reportBody .rep-core li").length === 8, "vuosiraportissa 8 täytettävää ydinmittaria");
  for (const f of ["roudarimanifesti-sv.html", "roudarimanifesti-en.html", "templates/oikeusheet-sv.pdf", "templates/oikeusheet-en.pdf"]) {
    ok(doc.querySelector('a[href="' + f + '"]') && fs.existsSync(path.join(ROOT, f.replace(/\.html$/, ".md"))), "kieliversion linkki ja tiedosto: " + f);
  }
  ok(doc.querySelector("#tekijalle a[href^='mailto:']") && doc.querySelector("a[href='#tekijalle']"), "tekijän osio ja linkki siihen löytyvät");
  ok(doc.querySelector("#tekijalle a[href='tyoaikalaskuri.html#keikka']"), "tekijän osiosta linkki keikkatarkistukseen");

  // D: työaikalaskuri
  const rows7 = {}; for (let d = 7; d <= 14; d++) rows7[d] = { s: "08:00", e: "20:00", b: "" };
  w = load("tyoaikalaskuri.html", { seed: { schema: 3, tasks: { "talkoot-ydinroolit": { done: true } }, worktime: { active: "2026-12", months: { "2026-12": { name: "", aw: "", am: "", rows: rows7 } } } } });
  let sum = w.document.getElementById("tsSummary").textContent;
  ok(/Viikkolepo-ongelmat \(35 h\): 1/.test(sum) && /V50: 84,0 h \(viikkolepo/.test(sum), "ma–ma 12 h vuorot putkeen → viikkolepovaroitus (" + sum.match(/V50[^V]*/) + ")");
  const rows6 = {}; for (let d = 7; d <= 12; d++) rows6[d] = { s: "08:00", e: "16:00", b: "" };
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-12": { name: "", aw: "", am: "", rows: rows6 } } } } });
  sum = w.document.getElementById("tsSummary").textContent;
  ok(/Viikkolepo-ongelmat \(35 h\): 0/.test(sum), "6 työpäivää + vapaa sunnuntai → ei viikkolepovaroitusta");
  const rows21 = {}; for (let d = 1; d <= 21; d++) rows21[d] = { s: "09:00", e: "17:00", b: "" };
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-12": { name: "", aw: "", am: "", rows: rows21 } } } } });
  sum = w.document.getElementById("tsSummary").textContent;
  ok(/Viikkolepo-ongelmat \(35 h\): [23]/.test(sum), "3 viikkoa joka päivä töissä → varoitus useammalla viikolla (" + sum.match(/Viikkolepo-ongelmat[^V]*/) + ")");
  // vuodenvaihde: viikko 53 / viikko 1 järjestyksessä
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-12": { name: "", aw: "", am: "", rows: { "31": { s: "08:00", e: "12:00", b: "" } } } } } } });
  ok(/Kuukausi: 4,0 h/.test(w.document.getElementById("tsSummary").textContent), "vuodenvaihteen viikko (V53) lasketaan");
  // kuukauden raja: 30.11. 14–23, 1.12. 06–14 → lepo 7 h
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-11": { rows: { "30": { s: "14:00", e: "23:00", b: "" } } }, "2026-12": { name: "", aw: "", am: "", rows: { "1": { s: "06:00", e: "14:00", b: "" } } } } } } });
  const first = w.document.querySelector("#tsBody tr").textContent;
  ok(/Lepo 7,0 h < 11 h/.test(first), "vuorokausilepo lasketaan kuukauden rajan yli");
  // keskiyön yli: 4.12. 18–02, 5.12. 10–18 → lepo 8 h
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-12": { name: "", aw: "", am: "", rows: { "4": { s: "18:00", e: "02:00", b: "" }, "5": { s: "10:00", e: "18:00", b: "" } } } } } } });
  const r5 = w.document.querySelectorAll("#tsBody tr")[4].textContent;
  ok(/8,0/.test(r5) && /Lepo 8,0 h < 11 h/.test(r5), "keskiyön yli jatkuva vuoro: lepo 8 h");
  // laskuri ei ylikirjoita toisen välilehden ruksia
  w = load("tyoaikalaskuri.html", { seed: { schema: 3, tasks: {}, worktime: wt } });
  const cur = LS(w); cur.tasks = { "palaute-kanava": { done: true } }; w.localStorage.setItem("roudarimanifesti-v2", JSON.stringify(cur));
  const inp = w.document.querySelector('#tsBody input[data-d="2"][data-f="s"]');
  inp.value = "09:00"; inp.dispatchEvent(new w.Event("input", { bubbles: true }));
  st = LS(w);
  ok(st.tasks["palaute-kanava"] && st.worktime.months["2026-12"].rows["2"].s === "09:00", "laskurin tallennus säilyttää toisessa välilehdessä tehdyt ruksit");

  // toinen vuoro: 4.12. 08–12 ja 19–02 → 11 h; 5.12. alkaa 12:00 → lepo 10 h toisen vuoron päättymisestä
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-12": { name: "", aw: "", am: "", rows: {
    "4": { s: "08:00", e: "12:00", s2: "19:00", e2: "02:00", b: "" }, "5": { s: "12:00", e: "16:00", b: "" } } } } } } });
  let trs = w.document.querySelectorAll("#tsBody tr");
  ok(/11,0/.test(trs[3].children[6].textContent), "kaksi vuoroa samana päivänä: tunnit lasketaan yhteen (" + trs[3].children[6].textContent + ")");
  ok(/Lepo 10,0 h < 11 h/.test(trs[4].textContent), "vuorokausilepo lasketaan toisen vuoron päättymisestä");
  ok(w.document.querySelectorAll("#tsBody tr")[0].querySelectorAll("input").length === 5, "rivillä viisi syöttökenttää");
  // ristiriitaiset ajat: 2. vuoro venyttäisi jakson yli vuorokauden
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-12": { name: "", aw: "", am: "", rows: {
    "3": { s: "08:00", e: "20:00", s2: "07:00", e2: "10:00", b: "" } } } } } } });
  ok(/Tarkista ajat/.test(w.document.querySelectorAll("#tsBody tr")[2].textContent), "yli vuorokauden jakso merkitään tarkistettavaksi");
  // CSV
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: { "2026-12": { name: "Maija Meikäläinen", aw: "40", am: "", rows: {
    "1": { s: "08:00", e: "16:30", b: "0.5" } } } } } } });
  w.document.getElementById("tsCsv").click();
  const csv = await new Promise((res) => { const fr = new w.FileReader(); fr.onload = () => res(fr.result); fr.readAsText(w.__blob); });
  ok(csv.includes("2026-12-01;ti;08:00;16:30;;;0,5;8,0") && csv.split("\r\n").some((l) => l.startsWith("Tekijä;Maija Meikäläinen")), "CSV-vienti: rivit puolipisteellä ja desimaalipilkulla");

  // E: tarkista oma keikkasi
  const gig = (rows) => load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: {}, gig: { rows } } } });
  const gcCells = (w, i) => [...w.document.querySelectorAll("#gcBody tr")[i].querySelectorAll("td")].slice(4, 9).map((c) => c.textContent);
  w = gig([{ date: "2026-12-05", s: "18:00", e: "02:00", b: "" }, { date: "2026-12-06", s: "10:00", e: "20:00", b: "0.5" }]);
  let g0 = gcCells(w, 0), g1 = gcCells(w, 1);
  ok(g0[0] === "8,0" && g0[2] === "3,0" && g0[3] === "2,0", "keikka: yön yli -vuoro, yötunnit 23–06 ja sunnuntaitunnit (" + g0.join(" | ") + ")");
  ok(g1[1] === "8,0" && /Lepo 8,0 h < 11 h/.test(g1[4]) && /Tarkista tauko/.test(g0[4]), "keikka: lepo edellisestä ja taukomuistutus (" + g1.join(" | ") + ")");
  w.document.getElementById("gcCopy").click();
  const gtxt = w.document.getElementById("gcText");
  ok(!gtxt.hidden && /la 5\.12\.2026 18:00–02:00: 8,0 h/.test(gtxt.value) && /Sunnuntaina: 12,0 h/.test(gtxt.value), "keikka: yhteenveto tekstinä kopioitavaksi");
  const week7 = []; for (let d = 1; d <= 7; d++) week7.push({ date: "2026-12-0" + d, s: "08:00", e: "20:00", b: "1" });
  w = gig(week7);
  let gsum = w.document.getElementById("gcSummary").textContent;
  ok(/35 h viikkovapaa puuttuu/.test(gsum) && /V49: 66,0 h \(yli 40 h/.test(gsum), "keikka: 7 päivää putkeen → viikkovapaa- ja 40 h -varoitus");
  w = gig(week7.slice(0, 5));
  ok(!/viikkovapaa puuttuu/.test(w.document.getElementById("gcSummary").textContent), "keikka: 5 päivää → viikkovapaa mahtuu jakson ulkopuolelle");
  w.document.getElementById("gcAdd").click();
  ok(LS(w).worktime.gig.rows[5].date === "2026-12-06" && w.document.querySelectorAll("#gcBody tr").length === 6, "keikka: uusi vuoro seuraavalle päivälle ja tallentuu");
  w.document.querySelector("#gcBody [data-remove='0']").click();
  ok(LS(w).worktime.gig.rows.length === 5 && LS(w).worktime.gig.rows[0].date === "2026-12-02", "keikka: vuoron poisto");
  w = gig([{ date: "2026-12-05", s: "08:00", e: "10:00", b: "3" }]);
  ok(/Tarkista ajat/.test(gcCells(w, 0)[4]), "keikka: tauot yli vuoron pituuden → tarkista ajat");
  w = load("tyoaikalaskuri.html", { seed: { worktime: { active: "2026-12", months: {}, gig: { rows: [{ date: "2026-12-05", s: "08:00", e: "16:00", b: "" }] } } } });
  w.document.getElementById("tsClear").click();
  ok(LS(w).worktime.gig.rows.length === 1, "kuukausikirjanpidon tyhjennys säilyttää keikkatarkistuksen");

  // teema ja saavutettavuus
  for (const file of ["index.html", "tyoaikalaskuri.html"]) {
    w = load(file, { seed: { worktime: wt } });
    await new Promise((r) => w.addEventListener("load", r));
    const d = w.document, btn = d.querySelector("[data-theme-toggle]");
    ok(btn && !d.documentElement.hasAttribute("data-theme") && /Vaalea/.test(btn.textContent), file + ": teemavalitsin näkyy, oletus seuraa järjestelmää");
    btn.click();
    ok(d.documentElement.getAttribute("data-theme") === "light" && w.localStorage.getItem("roudarimanifesti-teema") === "light"
      && /Tumma/.test(btn.textContent) && d.querySelector('meta[name="theme-color"]').content === "#f6f4ef", file + ": vaalea teema vaihtuu ja tallentuu");
    ok(LS(w).worktime.months["2026-12"].name === "Testi", file + ": teeman vaihto ei koske tallennettua tilaa");
    ok(d.querySelector("a.skip-link[href='#sisalto']") && d.querySelector("main#sisalto"), file + ": ohituslinkki ja main-alue");
    w = load(file, { theme: "light" });
    ok(w.document.documentElement.getAttribute("data-theme") === "light", file + ": tallennettu teema otetaan käyttöön ennen piirtoa");
  }
  w = load("index.html");
  ok(w.document.getElementById("flash").getAttribute("aria-live") === "polite", "ilmoitukset luetaan ruudunlukijalla (aria-live)");
  w = load("tyoaikalaskuri.html", { seed: { worktime: wt } });
  ok(w.document.querySelector("#tsBody tr th[scope=row]") && w.document.querySelectorAll("#tsBody tr")[0].children[6].textContent.includes("8,0"), "laskurin päivä on riviotsikko ja sarakkeet ennallaan");

  console.log(fails ? `\n${fails} testiä epäonnistui` : "\nKaikki testit ok");
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
