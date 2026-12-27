// Fehlerseite (404.html) für die ganze Seite.
// 1. QR-Codes der Vinyl Music Map: /VINYL/<ID> sofort an die Weiterleitungsfunktion geben.
// 2. Sonst: Fehlerseite in der Sprache der Seite (gespeicherte Wahl wie auf der Startseite, sonst Browsersprache).
(function () {
  var FUNKTION = "";   // Adresse der Scaleway-Funktion, z. B. https://…functions.fnc.fr-par.scw.cloud
  var m = location.pathname.match(/^\/vinyl\/([A-Za-z0-9]{1,16})\/?$/i);
  if (m && FUNKTION) {
    document.documentElement.className = "qr";
    location.replace(FUNKTION + "/" + m[1].toUpperCase());
  }

  var T = {
    en: { kicker: "Error 404", titel: "Off the map", text: "This page does not exist, or it has moved. Maybe there is a typo in the link.",
          start: "Back to the homepage", shop: "Visit the shop on Etsy", footer_shop: "Etsy shop", imprint: "Imprint", privacy: "Privacy",
          etsy_tm: "Etsy is a trademark of Etsy, Inc. This site is not affiliated with or endorsed by Etsy.", ui_lang: "Language of this page",
          qr_kicker: "Vinyl Music Map", qr_titel: "One moment", qr_text: "Opening your link…", title: "Page not found" },
    de: { kicker: "Fehler 404", titel: "Hier endet die Karte", text: "Diese Seite gibt es nicht oder sie ist umgezogen. Vielleicht steckt ein Tippfehler im Link.",
          start: "Zur Startseite", shop: "Zum Shop auf Etsy", footer_shop: "Etsy-Shop", imprint: "Impressum", privacy: "Datenschutz",
          etsy_tm: "Etsy ist eine Marke von Etsy, Inc. Diese Seite steht in keiner Verbindung zu Etsy und wird nicht von Etsy unterstützt.", ui_lang: "Sprache dieser Seite",
          qr_kicker: "Vinyl Music Map", qr_titel: "Einen Moment", qr_text: "Dein Link wird geöffnet…", title: "Seite nicht gefunden" },
    fr: { kicker: "Erreur 404", titel: "Hors de la carte", text: "Cette page n’existe pas ou a été déplacée. Le lien contient peut-être une faute de frappe.",
          start: "Retour à l’accueil", shop: "Voir la boutique sur Etsy", footer_shop: "Boutique Etsy", imprint: "Mentions légales", privacy: "Confidentialité",
          etsy_tm: "Etsy est une marque d’Etsy, Inc. Ce site n’est ni affilié à Etsy ni approuvé par Etsy.", ui_lang: "Langue de cette page",
          qr_kicker: "Vinyl Music Map", qr_titel: "Un instant", qr_text: "Ouverture de votre lien…", title: "Page introuvable" },
    es: { kicker: "Error 404", titel: "Fuera del mapa", text: "Esta página no existe o se ha trasladado. Quizá el enlace tenga una errata.",
          start: "Volver al inicio", shop: "Visitar la tienda en Etsy", footer_shop: "Tienda en Etsy", imprint: "Aviso legal", privacy: "Privacidad",
          etsy_tm: "Etsy es una marca de Etsy, Inc. Este sitio no está afiliado a Etsy ni cuenta con su respaldo.", ui_lang: "Idioma de esta página",
          qr_kicker: "Vinyl Music Map", qr_titel: "Un momento", qr_text: "Abriendo tu enlace…", title: "Página no encontrada" }
  };

  function sprache() {
    var s = null; try { s = localStorage.getItem("ui"); } catch (e) {}
    if (T[s]) return s;
    var nav = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < nav.length; i++) { var k = String(nav[i]).slice(0, 2).toLowerCase(); if (T[k]) return k; }
    return "en";
  }
  function setzen(l, merken) {
    var t = T[l];
    document.documentElement.lang = l;
    document.title = t.title + " · Elsewhere Maps";
    document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t[e.getAttribute("data-t")]; });
    document.querySelectorAll("[data-t-aria]").forEach(function (e) { e.setAttribute("aria-label", t[e.getAttribute("data-t-aria")]); });
    document.querySelectorAll(".uilang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-ui") === l)); });
    if (merken) try { localStorage.setItem("ui", l); } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () {
    setzen(sprache(), false);
    document.querySelectorAll(".uilang button").forEach(function (b) {
      b.addEventListener("click", function () { setzen(b.getAttribute("data-ui"), true); });
    });
  });
})();
