/*
 * Teemavalitsin. Ladataan <head>-osassa, jotta tallennettu teema on voimassa
 * ennen sivun piirtämistä. Valinta tallentuu vain käyttäjän selaimeen.
 * Painikkeet: <button type="button" class="theme-toggle" data-theme-toggle></button>
 */
(function () {
  var KEY = "roudarimanifesti-teema";
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) { /* localStorage ei käytettävissä */ }

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  function current() {
    return root.getAttribute("data-theme") || systemTheme();
  }
  function sync() {
    var theme = current();
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6f4ef" : "#0e1116");
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      var toLight = theme === "dark";
      buttons[i].textContent = toLight ? "☀ Vaalea teema" : "☾ Tumma teema";
      buttons[i].setAttribute("aria-label", toLight ? "Vaihda vaaleaan teemaan" : "Vaihda tummaan teemaan");
    }
  }
  function toggle() {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch (e) { /* ei tallennusta */ }
    sync();
  }

  function init() {
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener("click", toggle);
    sync();
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: light)");
      if (mq.addEventListener) mq.addEventListener("change", sync);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
