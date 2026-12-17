/* Documents Tunisie — langue (français / arabe), en-tête et pied communs, protection légère, recherche de l'accueil */
const MAJ = "05/10/2026";   // date UNIQUE de la dernière vérification des fiches (changée par le robot surveillance.yml)
const SITE = "https://documents.clicvia.com/";

/* --- anti-cadre : le site ne s'affiche pas dans la page d'un autre site --- */
// La mémoire du navigateur est PARTAGÉE par tous les sites d'ah6259.github.io : n'accepter que « fr » ou « ar »
// (le site des conférences gardait « en » → textes tous cachés)
(function () {
  if (window.top === window.self) return;
  let memeSite = false;
  try { memeSite = window.top.location.hostname === window.location.hostname; } catch (e) { memeSite = false; }
  if (!memeSite) { try { window.top.location.href = window.location.href; } catch (e) { document.documentElement.hidden = true; } }
})();

(function () {
  const html = document.documentElement;
  const racine = html.dataset.racine || "";                      // dossier des FICHIERS (style, scripts, images)
  // UNE ADRESSE PAR LANGUE (21/11/2026, tools/langues.mjs) : l'ARABE est à l'adresse principale (décision d'Ahmed : « les Tunisiens
  // lisent l'arabe »), le français dans fr/ ; les adresses ar/ du matin du 21/11 sont de simples renvois vers la racine.
  // Sur ces pages (data-langue-fixe), la langue est celle de l'ADRESSE : le bouton de langue ouvre l'autre adresse
  // (data-autre-langue, mêmes paramètres, même ancre) ; un ancien lien « ?lang=ar », ou un visiteur venu d'une page du site qui
  // avait choisi l'autre langue, est renvoyé vers la bonne adresse. Jamais pour un robot (Google, visiteur simulé), un lien
  // partagé ou dans un cadre. Seule la page vidéo (video/) garde une adresse et ?lang=.
  const FIXE = html.dataset.langueFixe === "fr" || html.dataset.langueFixe === "ar" ? html.dataset.langueFixe : "";
  const site = html.dataset.site !== undefined ? html.dataset.site : racine;   // dossier des PAGES (fr/… sur une page française)
  window.racinePages = () => site;
  // ARABE par défaut (décision d'Ahmed : la plupart des documents se font en arabe en Tunisie) ; le choix du visiteur est gardé
  let langue = "ar", gardee = "";
  try { gardee = /^(fr|ar)$/.test(localStorage.getItem("langue") || "") ? localStorage.getItem("langue") : ""; } catch (e) {}
  langue = gardee || "ar";
  const demande = new URLSearchParams(location.search).get("lang");
  if (demande === "ar" || demande === "fr") langue = demande;
  const aller = l => {                                            // autre adresse de la même page, mêmes paramètres, même ancre
    try { localStorage.setItem("langue", l); } catch (e) {}
    const q = new URLSearchParams(location.search); q.delete("lang");
    const u = html.dataset.autreLangue + (q.toString() ? "?" + q : "") + location.hash;
    if (window.allerVers) return window.allerVers(u);            // pour les tests
    try { location.replace(u); } catch (e) {}
  };
  if (FIXE) {
    let robot = false;
    try { robot = navigator.webdriver === true || window.top !== window.self; } catch (e) { robot = true; }
    // venu d'une page du site (mais pas d'un renvoi ar/… : ce lien demandait l'arabe)
    const duSite = (document.referrer || "").indexOf(location.origin + "/") === 0 && (document.referrer || "").indexOf(location.origin + "/ar/") !== 0;
    const voulue = (demande === "ar" || demande === "fr") ? demande : (duSite ? gardee : "");
    langue = FIXE;
    if (voulue && voulue !== FIXE && !robot) aller(voulue);
  }
  window.T = (fr, ar) => html.lang === "ar" ? ar : fr;

  // sélecteur de langue commun clicvia-ds (§ 91, lot 3, décembre 2026) : « Fr | ع » ; la langue de la page est marquée (aria-current), l'AUTRE
  // (class="langue", vrai lien vers l'autre adresse) change de langue ; au téléphone, seule l'autre langue reste visible (44 px)
  function langues() {
    const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const autre = FIXE ? (html.dataset.autreLangue || "") : "?lang=" + (html.lang === "ar" ? "fr" : "ar");
    const lien = (l, court, long) => html.lang === l
      ? `<a aria-current="true" href="${esc(location.pathname)}" hreflang="${l}" lang="${l}" title="${long}">${court}</a>`
      : `<a class="langue" href="${esc(autre)}" hreflang="${l}" lang="${l}" title="${long}">${court}</a>`;
    return `<nav class="ds-langues" aria-label="${T("Langue", "اللغة")}">${lien("fr", "Fr", "Français")}${lien("ar", "ع", "العربية")}</nav>`;
  }
  function cadre() {
    const e = document.getElementById("entete");
    if (e) e.innerHTML = `
      <div class="wrap">
        <a class="logo" href="${site || "./"}">
          <img class="logo-mark" src="${racine}assets/logo.svg" alt="" width="34" height="34">
          <span class="logo-nom">${T("Documents Tunisie", "وثائق تونس")}
            <small>${T("1 PDF gratuit par jour · français et arabe", "PDF مجاني كل يوم · بالعربية والفرنسية")}</small></span>
        </a>
        <a class="entete-annuaire" href="https://avocats.clicvia.com/${html.lang === "ar" ? "ar/" : ""}" rel="noopener noreferrer" target="_blank" data-annuaire="lien-site/avocats" aria-label="${T("Avocats et notaires (annuaire gratuit)", "محامون وعدول (دليل مجاني)")}"><img src="${racine}assets/logo-avocats-notaires.svg" alt="" width="22" height="22"><span>${T("Avocats et notaires", "محامون وعدول")}</span></a>
        <button class="partager" type="button" aria-label="${T("Partager cette page", "شارك هذه الصفحة")}" title="${T("Partager", "شارك")}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button>
        ${langues()}
      </div>`;
    const p = document.getElementById("pied");
    if (p) p.innerHTML = `
      <div class="wrap">
        <a class="ds-signature" href="${T("https://clicvia.com/", "https://clicvia.com/ar/")}" rel="noopener">Clicvia</a>
        <div class="pied-logo"><img src="${racine}assets/logo.svg" alt="" width="24" height="24"> ${T("Documents Tunisie", "وثائق تونس")}</div>
        <nav>
          <a href="${site || "./"}">${T("Tous les documents", "كل الوثائق")}</a>
          <a href="${site}vente-voiture/">${T("Vendre une voiture", "بيع سيارة")}</a>
          <a href="${site}location-maison/">${T("Louer un logement", "كراء مسكن")}</a>
          <a href="https://avocats.clicvia.com/${html.lang === "ar" ? "ar/" : ""}" rel="noopener noreferrer" target="_blank" data-annuaire="lien-site/avocats">${T("Avocats et notaires", "محامون وعدول")}</a>
          <a href="${site}a-propos/">${T("Comment fonctionne le site ?", "كيف يعمل الموقع؟")}</a>
          <a href="${site}#avis">${T("Votre avis", "رأيك")}</a>
        <a href="https://clicvia.com/" rel="noopener" target="_blank">${T("Tous nos services", "كل خدماتنا")}</a>
        <a href="${T("https://clicvia.com/confidentialite/", "https://clicvia.com/ar/confidentialite/")}" rel="noopener" target="_blank">${T("Confidentialité", "الخصوصية")}</a>
        <a href="${T("https://clicvia.com/conditions/", "https://clicvia.com/ar/conditions/")}" rel="noopener" target="_blank">${T("Conditions d'utilisation", "شروط الاستعمال")}</a>
        </nav>
        <p>${T(`Informations vérifiées le ${MAJ} à partir des sources officielles citées sur chaque page.`, `معلومات تم التثبت منها في ${MAJ} انطلاقا من المصادر الرسمية المذكورة في كل صفحة.`)}</p>
        <p>${T("Site non officiel : modèles indicatifs qui ne remplacent pas un avocat. Le PDF est fabriqué dans votre téléphone : aucune donnée n'est envoyée.",
               "موقع غير رسمي: نماذج استرشادية لا تعوض المحامي. يُصنع ملف PDF في هاتفك: لا تُرسل أي معطيات.")}</p>
        <p>${T("Les noms et marques cités appartiennent à leurs propriétaires.", "الأسماء والعلامات المذكورة على ملك أصحابها.")}</p>
        <p>© 2026 Documents Tunisie — ${T("tous droits réservés.", "جميع الحقوق محفوظة.")}</p>
      </div>`;
    document.querySelectorAll(".langue").forEach(b => b.addEventListener("click", ev => (ev && ev.preventDefault && ev.preventDefault(), 0) || FIXE ? aller(FIXE === "ar" ? "fr" : "ar") : appliquer(html.lang === "ar" ? "fr" : "ar")));
    // bouton Partager (demande d'Ahmed) : menu de partage du téléphone, sinon WhatsApp avec le lien de la page
    document.querySelectorAll(".partager").forEach(b => b.addEventListener("click", async () => {
      const url = location.href.split("#")[0].replace(/[?&]lang=(fr|ar)/, ""), titre = document.title.split(" | ")[0];
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "partage" + location.pathname.replace(/^\/documents-tunisie\//, "/"), title: "Partage", event: true }); } catch (e) {}
      return window.partagerLien();
    }));
    document.querySelectorAll("[data-maj]").forEach(x => x.textContent = MAJ);
    // fiche « âgée » : plus de 12 mois depuis la vérification (selon la date du visiteur)
    const [j, m, a] = MAJ.split("/").map(Number);
    const age = (Date.now() - new Date(a, m - 1, j).getTime()) / 864e5;
    const vieux = document.getElementById("alerte-age");
    if (vieux) { vieux.hidden = age <= 365; vieux.querySelector(".wrap").textContent = T("Information à revérifier : la dernière vérification date de plus d'un an.", "معلومات يجب إعادة التثبت منها: آخر تثبت يعود إلى أكثر من سنة."); }
  }

  function appliquer(l) {
    html.lang = l; html.dir = l === "ar" ? "rtl" : "ltr";
    if (!FIXE) { try { localStorage.setItem("langue", l); } catch (e) {} }   // page à langue fixe : on garde seulement un vrai choix (bouton)
    cadre();
    document.dispatchEvent(new Event("langue"));
  }
  document.addEventListener("DOMContentLoaded", () => appliquer(langue));
})();

/* --- protection légère : images, contenus de valeur, texte copié --- */
document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest("img, .hero, .feuille, .protege")) e.preventDefault(); });
document.addEventListener("dragstart", e => { if (e.target.closest && e.target.closest("img, .protege")) e.preventDefault(); });
document.addEventListener("copy", e => {
  const el = document.activeElement;
  if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;          // les champs du formulaire restent libres
  const sel = String(window.getSelection ? window.getSelection() : "");
  if (!sel || !e.clipboardData) return;
  const source = location.href.split("?")[0].split("#")[0];
  e.clipboardData.setData("text/plain", sel + "\n\nSource : " + source + " — © Documents Tunisie, tous droits réservés.");
  e.preventDefault();
});

/* --- boutons de choix (un seul actif) --- */
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".choix button");
  if (!b) return;
  b.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
});

/* --- lien vers un annuaire gratuit : clic compté anonymement (seulement le nom de la page, rien d'autre) --- */
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a[data-annuaire]");
  if (!a) return;
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: a.dataset.annuaire, title: "Annuaire : " + a.dataset.annuaire, event: true }); } catch (err) {}
});

/* --- clics vers la page du Pass Journée (25/11/2026, décision d'Ahmed ; PAS de gratuité) : tout lien data-clic="<nom>" (phrase sous
   « Télécharger le PDF », écran de blocage, tampon de l'aperçu, rappel « Renouveler mon Pass ») est compté dans GoatCounter comme un
   ÉVÉNEMENT « /documents-tunisie/clic/<nom> » (préfixe du site, compteur commun), sans savoir qui clique. Rien si GoatCounter est absent
   ou bloqué ; le lien s'ouvre toujours. --- */
const TITRES_CLIC = { "pass-modele": "Clic vers le Pass (phrase sous « Télécharger le PDF »)", "pass-blocage": "Clic vers le Pass (écran « document gratuit du jour déjà pris »)",
  "pass-apercu": "Clic vers le Pass (tampon de l'aperçu)", "pass-rappel": "Clic « Renouveler mon Pass » (rappel de fin)" };
document.addEventListener("click", e => {
  const a = e.target && e.target.closest && e.target.closest("a[data-clic]");
  if (!a) return;
  const nom = (a.getAttribute("data-clic") || "").replace(/[^a-z-]/g, "");
  if (!nom) return;
  try { if (window.goatcounter && typeof window.goatcounter.count === "function")
    window.goatcounter.count({ path: "/documents-tunisie/clic/" + nom, title: TITRES_CLIC[nom] || "Clic " + nom, event: true }); } catch (err) {}
});

function lienWhatsApp(texte) { return "https://wa.me/?text=" + encodeURIComponent(texte + " " + location.href.split("?")[0]); }

/* --- accueil : recherche et catégories --- */
document.addEventListener("DOMContentLoaded", () => {
  const champ = document.getElementById("recherche");
  if (!champ) return;
  const cartes = [...document.querySelectorAll("[data-cherche]")];
  const sansAccent = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[إأآا]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  const SON = window.sonRecherche;   // assets/son.js, chargé sur l'accueil seulement
  let cat = "";
  function filtrer() {
    const mots = sansAccent(champ.value.trim()).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const c of cartes) {
      const t = sansAccent(c.dataset.cherche);
      // recherche « au son » (règle commune § 27, 18/10/2026) : Djerba = Jerba, Qairouan = Kairouan… (assets/son.js, outil commun)
      if (SON && c._son === undefined) c._son = SON.cle(c.dataset.cherche);
      const ok = (!cat || c.dataset.cat === cat) && (mots.every(m => t.includes(m)) || (!!SON && SON.trouve(c._son, champ.value)));
      c.hidden = !ok; if (ok) n++;
    }
    document.getElementById("aucun").hidden = n > 0;
    afficherCompte(mots.length > 0 || !!cat, n);
    document.querySelectorAll(".bloc-docs").forEach(b => b.hidden = !b.querySelector("[data-cherche]:not([hidden])"));
    noterSiVide(n);
  }
  /* Nombre de résultats (VS.5, 18/10/2026) : « 3 documents », « 1 document », « Aucun document » ; caché sans recherche ni catégorie */
  const compte = document.getElementById("compte-recherche");
  let dernier = null;
  function afficherCompte(actif, n) {
    dernier = actif ? n : null;
    if (!compte) return;
    compte.hidden = !actif;
    if (!actif) { compte.textContent = ""; return; }
    // en arabe, « عدد الوثائق: N » : toujours le chiffre, sans accord du nombre (duel, pluriel) qui le ferait disparaître
    compte.textContent = n === 0 ? T("Aucun document", "لا توجد أي وثيقة") : T(n + (n === 1 ? " document" : " documents"), "عدد الوثائق: " + n);
  }
  document.addEventListener("langue", () => { if (dernier !== null) afficherCompte(true, dernier); });
  /* Recherche sans résultat : on note le mot cherché (anonyme, statistique GoatCounter), pour ajouter les documents
     manquants. Seulement après 2 s sans frappe, une fois par mot ; les chiffres sont retirés (jamais de n° CIN/téléphone). */
  const notes = new Set(); let minuteur;
  function noterSiVide(n) {
    clearTimeout(minuteur);
    const mot = sansAccent(champ.value).replace(/[0-9]+/g, " ").replace(/[^\p{L} '-]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, 40);
    if (n > 0 || cat || mot.length < 3 || notes.has(mot)) return;
    minuteur = setTimeout(() => {
      notes.add(mot);
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "recherche-vide/" + mot.replace(/ /g, "-"), title: "Recherche sans résultat : " + mot, event: true }); } catch (e) {}
    }, 2000);
  }
  champ.addEventListener("input", filtrer);
  document.querySelectorAll(".cat").forEach(b => b.addEventListener("click", () => {
    cat = cat === b.dataset.cat ? "" : b.dataset.cat;
    document.querySelectorAll(".cat").forEach(x => x.classList.toggle("on", x.dataset.cat === cat));
    filtrer();
  }));
  const placeholder = () => champ.placeholder = T("Rechercher : procuration, congé…", "ابحث: توكيل، عطلة، كراء…");
  document.addEventListener("langue", placeholder); placeholder();
});

/* --- bouton Partager sur WhatsApp --- */
document.addEventListener("DOMContentLoaded", () => {
  const a = document.getElementById("partage");
  if (!a) return;
  const maj = () => a.href = lienWhatsApp(T(a.dataset.fr, a.dataset.ar));
  document.addEventListener("langue", maj); maj();
});

/* Installation sur le téléphone : service worker PRUDENT (sw.js : réseau d'abord pour les pages et les données).
   Seulement en https (jamais en file: pendant les tests locaux). */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => {
    try { navigator.serviceWorker.register(BASE_SITE + "sw.js", { scope: BASE_SITE }).catch(() => {}); } catch (e) { /* rien : le site marche sans */ }
  });
}

/* >>> vidéo de présentation : page video/ partagée par le bouton « Partager » (outil vidéos d'Ahmed) */
/* Adresse du site (11 octobre 2026) : documents.clicvia.com (racine « / ») ; l'ancienne adresse ah6259.github.io/documents-tunisie/ redirige
   vers elle. BASE_SITE = dossier du site selon l'adresse ; GoatCounter garde le préfixe /documents-tunisie (compteur commun). */
var BASE_SITE = /\.github\.io$/.test(location.hostname) ? "/documents-tunisie/" : "/";
window.goatcounter = window.goatcounter || {};
window.goatcounter.path = function (p) { return BASE_SITE === "/" ? "/documents-tunisie" + p : p; };
window.VIDEO_SITE = {"base": BASE_SITE, "defaut": "ar", "nom": {"fr": "Documents Tunisie", "ar": "وثائق تونس"}};
/* Bouton « Partager » (demande d'Ahmed, octobre 2026) : partage un LIEN vers la page vidéo du site (qui montre la vidéo
   de présentation, avec un gros bouton « Ouvrir le site ») + l'adresse du site dans le texte. WhatsApp et Facebook
   affichent l'aperçu de la page vidéo (grande image, vidéo lisible sur Facebook). Menu de partage du téléphone, sinon WhatsApp.
   Espace professionnels des annuaires : page « video-pro/ ». Réglages : window.VIDEO_SITE (juste au-dessus). */
(function () {
  var S = window.VIDEO_SITE, ORIGINE = S.base === "/" ? "https://documents.clicvia.com" : "https://ah6259.github.io";
  function langue() { return document.documentElement.lang || S.defaut; }
  function M(o) { return o[langue()] || o[S.defaut] || o.fr; }
  // page vidéo à partager (et page du site correspondante) selon la page où l'on est
  window.pageVideo = function () {
    var chemin = location.pathname, pro = false;
    for (var i = 0; i < (S.pro || []).length; i++) if (chemin.indexOf(S.base + S.pro[i]) === 0) pro = true;
    var l = langue(), q = l !== S.defaut ? "?lang=" + l : "";
    // une adresse par langue (21/11/2026) : le site en arabe est à la racine, en français sous fr/ (plus de ?lang= pour les pages)
    return { page: ORIGINE + S.base + (pro ? "video-pro/" : "video/") + q, site: ORIGINE + S.base + (pro ? S.site_pro + q + (S.ancre_pro || "") : (l === "fr" ? "fr/" : "")),
             titre: M(pro ? S.titre_pro : S.nom) };
  };
  window.partagerLien = function (titre, site) {
    var v = window.pageVideo(), t = titre || v.titre;
    if (site) v.site = site;
    var texte = t + "\n" + M({ fr: "Le site : ", ar: "الموقع: ", en: "The website: " }) + v.site + "\n" + M({ fr: "Regardez la vidéo :", ar: "شاهد الفيديو:", en: "Watch the video:" });
    function whatsapp() { window.open("https://wa.me/?text=" + encodeURIComponent(texte + " " + v.page), "_blank", "noopener"); return "whatsapp"; }
    if (navigator.share) {
      return navigator.share({ title: t, text: texte, url: v.page }).then(function () { return "lien"; }, function (e) {
        return e && e.name === "AbortError" ? "annule" : whatsapp();
      });
    }
    return Promise.resolve(whatsapp());
  };
  // page vidéo : textes dans la langue de la page (data-vfr / data-var / data-ven), vidéo de la langue (data-src-fr…)
  function traduire() {
    var l = langue();
    var el = document.querySelectorAll("[data-vfr]");
    for (var i = 0; i < el.length; i++) { var t = el[i].getAttribute("data-v" + l) || el[i].getAttribute("data-v" + S.defaut); if (t && el[i].textContent !== t) el[i].textContent = t; }
    var v = document.querySelector(".video-lecteur");
    if (v) {
      var s = v.getAttribute("data-src-" + l) || v.getAttribute("data-src-defaut") || v.getAttribute("src");
      if (!v.getAttribute("data-src-defaut")) v.setAttribute("data-src-defaut", v.getAttribute("src"));
      if (v.getAttribute("src") !== s) v.setAttribute("src", s);
      if (!v.getAttribute("data-poster-defaut")) v.setAttribute("data-poster-defaut", v.getAttribute("poster"));
      var po = v.getAttribute("data-poster-" + l) || v.getAttribute("data-poster-defaut");
      if (v.getAttribute("poster") !== po) v.setAttribute("poster", po);
    }
    // lien discret « Vidéo de présentation » en bas de l'accueil et de À propos -> la page vidéo
    var p = location.pathname.replace(/index\.html$/, "");
    var bs = document.querySelector(".btn-video-site");          // page vidéo : « Ouvrir le site » dans la langue choisie
    if (bs) bs.setAttribute("href", S.base + (l === "fr" ? "fr/" : ""));
    if ((p === S.base || p === S.base + "a-propos/" || p === S.base + "fr/" || p === S.base + "fr/a-propos/") && document.body) {   // body absent (langue posée dans <head>) : fait au DOMContentLoaded
      var b = document.getElementById("lien-video");
      if (!b) {
        b = document.createElement("p"); b.id = "lien-video"; b.className = "lien-video"; b.appendChild(document.createElement("a"));
        var m = document.querySelector("main"); if (m) m.insertAdjacentElement("afterend", b); else document.body.appendChild(b);
      }
      b.firstChild.href = S.base + "video/" + (l !== S.defaut ? "?lang=" + l : "");
      b.firstChild.textContent = M({ fr: "Vidéo de présentation", ar: "الفيديو التقديمي", en: "Presentation video" });
    }
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("[data-partager-video]");
    if (!b) return;
    e.preventDefault();
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "partage" + location.pathname.replace(S.base, "/"), title: "Partage", event: true }); } catch (x) {}
    window.partagerLien();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(traduire, 0); }); else setTimeout(traduire, 0);
  document.addEventListener("langue", function () { setTimeout(traduire, 0); });
  try { new MutationObserver(function () { setTimeout(traduire, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); } catch (x) {}
})();
/* <<< vidéo de présentation */
