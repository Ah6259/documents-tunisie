// Fabrique toutes les pages HTML du site à partir des données (assets/documents.js) :
//   node tools/generer.mjs
// À relancer après chaque modification des données, des textes ou des fichiers assets/ (le ?v= change tout seul).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { lire as lirePC, marque as marquePC, lirePaiement, etapePaiement } from "./pass_commun_textes.mjs";
import { createHash } from "crypto";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { createRequire } from "module";
import { versions, renvoi, titreFr } from "./langues.mjs";
import { lireMemoire, dateConnue, majMemoire } from "./lastmod.mjs";

export function pages(root) {
  const lire = f => readFileSync(join(root, f), "utf8");
  const req = createRequire(join(root, "tools", "x.js"));
  delete req.cache[req.resolve(join(root, "assets/documents.js"))];
  const { DOCS, CONTRATS, GUIDES, CATEGORIES, SOURCES, LEG_SUPPR, ETAPES_COURTES } = req(join(root, "assets/documents.js"));
  delete req.cache[req.resolve(join(root, "assets/modele.js"))];
  const CREDITS = JSON.parse(lire("assets/photos/credits.json"));
  const MAJ = lire("assets/page.js").match(/const MAJ = "([\d/]+)"/)[1];
  const URL = "https://documents.clicvia.com/";
  // ?v= : empreinte des fichiers communs (fins de ligne normalisées, pour que Windows et GitHub soient d'accord)
  const V = createHash("sha256").update(["assets/clicvia-ds/clicvia-ds.css", "assets/style.css", "assets/page.js", "assets/modele.js", "assets/documents.js", "assets/avis.js", "assets/pass.js", "assets/son.js", "assets/pass-commun.js", "assets/pass-reglages.js"]
    .map(f => lire(f).replace(/\r\n/g, "\n")).join("\n")).digest("hex").slice(0, 10);

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // dans un texte arabe, les mots latins et les nombres sont isolés (U+2068…U+2069) pour garder le bon ordre de lecture
  // (une parenthèse fermante qui appartient au texte arabe reste dehors : « (… لسنة 2026) » et non « (2026 »)
  const isoler = ar => String(ar).replace(/[A-Za-z0-9][A-Za-z0-9 .,'%/()+-]*[A-Za-z0-9)%]|[A-Za-z0-9]/g, m => {
    let fin = "";
    while (m.endsWith(")") && (m.match(/\(/g) || []).length < (m.match(/\)/g) || []).length) { fin += ")"; m = m.slice(0, -1); }
    return "⁨" + m + "⁩" + fin;
  });
  const bi = (fr, ar) => `<span data-l="fr">${esc(fr)}</span><span data-l="ar">${esc(isoler(ar))}</span>`;
  const svg = (d, cls = "") => `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ""}>${d}</svg>`;
  const ICONES = {
    remplir: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    imprimer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    signer: '<path d="M3 17c3-4 5-4 6-1s3 2 5-2 4-3 7 0"/><path d="M3 21h18"/>',
    municipalite: '<path d="M9 3h6v5l-1 3h-4L9 8z"/><path d="M4 14h16v4H4z"/><path d="M6 21h12"/>',
    recette: '<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.4c-.6-.8-1.5-1.2-2.6-1.2-1.5 0-2.6.8-2.6 1.9 0 2.8 5.4 1.4 5.4 4 0 1.1-1.1 1.9-2.8 1.9-1.1 0-2.1-.5-2.7-1.3M12 6.4v1.8M12 15.9v1.7"/>',
    attt: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h6M7 14h4"/><circle cx="16.5" cy="12" r="2"/>',
    remettre: '<path d="M4 4h16v12H4z"/><path d="M4 12h4l1.5 2h5L16 12h4"/><path d="M8 20h8"/>',
    poste: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    ecole: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    garder: '<path d="M3 6h6l2 2h10v11H3z"/>',
    verifier: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    liste: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    lieu: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    alerte: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17v.01"/>',
    livre: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-7"/>',
    pdf: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>',
    cadenas: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    bouclier: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>',
    loupe: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'
  };
  const WHATSAPP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>';
  const cat = id => CATEGORIES.find(c => c.id === id);
  const OUI = { oui: ["Oui", "نعم", "oui"], non: ["Non", "لا", "non"], parfois: ["Si on vous la demande", "عند الطلب", "oui"], possible: ["Facultatif", "اختياري", "oui"], averifier: ["À vérifier", "يُتثبت منه", "oui"] };
  // GoatCounter : statistiques de visite anonymes, sans cookies (compteur partagé avec les autres sites d'Ahmed)
  const COMPTEUR = "https://prix-eaux-tunisie.goatcounter.com";
  // « Votre avis » (règle d'Ahmed du 05/10/2026 : sur chacun de ses sites) : envoi au clic vers Formspree (assets/avis.js)
  const FORMSPREE = "https://formspree.io";
  const EMAIL_API = "https://api-email.clicvia.com";   // e-mail automatique au client du Pass (A.17, 25/11/2026)
  const AVIS = `<section class="carte avis" id="avis" aria-labelledby="avis-titre">
  <h2 id="avis-titre"><span data-l="fr">Votre avis</span><span data-l="ar">رأيك يهمّنا</span></h2>
  <p class="avis-intro"><span data-l="fr">Une remarque, une erreur, une idée ? Écrivez-nous : chaque message est lu.</span><span data-l="ar">ملاحظة، خطأ، فكرة؟ اكتب لنا: كل رسالة تُقرأ.</span></p>
  <form id="avis-form" action="https://formspree.io/f/mwlpakqj" method="POST">
    <fieldset>
      <legend><span data-l="fr">Votre note (facultatif)</span><span data-l="ar">تقييمك (اختياري)</span></legend>
      <div class="avis-notes">
        <label><input type="radio" name="note" value="😀 Très bien"><span class="emoji" aria-hidden="true">😀</span><span class="avis-cache"><span data-l="fr">Très bien</span><span data-l="ar">ممتاز</span></span></label>
        <label><input type="radio" name="note" value="🙂 Bien"><span class="emoji" aria-hidden="true">🙂</span><span class="avis-cache"><span data-l="fr">Bien</span><span data-l="ar">جيد</span></span></label>
        <label><input type="radio" name="note" value="😐 Moyen"><span class="emoji" aria-hidden="true">😐</span><span class="avis-cache"><span data-l="fr">Moyen</span><span data-l="ar">متوسط</span></span></label>
        <label><input type="radio" name="note" value="🙁 Pas bien"><span class="emoji" aria-hidden="true">🙁</span><span class="avis-cache"><span data-l="fr">Pas bien</span><span data-l="ar">سيئ</span></span></label>
      </div>
    </fieldset>
    <label class="avis-etiquette" for="avis-message"><span data-l="fr">Votre message</span><span data-l="ar">رسالتك</span></label>
    <textarea id="avis-message" name="message" required maxlength="1000" rows="4" data-ph-fr="Ce qui vous plaît, ce qui manque, une erreur à corriger…" data-ph-ar="ما يعجبك، ما ينقص، خطأ يجب تصحيحه…"></textarea>
    <span class="avis-compte" id="avis-compte" aria-live="off">0 / 1000</span>
    <label class="avis-etiquette" for="avis-email"><span data-l="fr">Votre e-mail (obligatoire, pour vous répondre)</span><span data-l="ar">بريدك الإلكتروني (إجباري، للرد عليك)</span></label>
    <input type="email" id="avis-email" name="email" autocomplete="email" required maxlength="200" data-ph-fr="nom@example.com" data-ph-ar="nom@example.com">
    <input type="hidden" name="site" value="Documents Tunisie">
    <input type="hidden" name="page" value="">
    <input type="hidden" name="_subject" value="Avis — Documents Tunisie">
    <input type="text" name="_gotcha" class="avis-piege" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="avis-actions">
      <button type="submit" class="avis-envoyer"><span data-l="fr">Envoyer</span><span data-l="ar">إرسال</span></button>
      <span id="avis-status" role="status" aria-live="polite"></span>
    </div>
    <p class="avis-mention"><span data-l="fr">Votre avis est envoyé au créateur du site (service Formspree). Rien n'est envoyé sans clic sur « Envoyer ».</span><span data-l="ar">يُرسل رأيك إلى صاحب الموقع (خدمة ⁨Formspree⁩). لا يُرسل أي شيء دون الضغط على «إرسال».</span></p>
  </form>
</section>`;
  // Annuaires gratuits d'Ahmed (05/10/2026) : encart sur les grands contrats et les pages à risque, JAMAIS dans le PDF
  // (il est dans <main>, caché à l'impression). Profession réglementée : texte neutre, pas de « meilleur », pas de classement.
  // Clic compté anonymement par page.js (attribut data-annuaire → événement GoatCounter).
  const AVOCATS = "https://avocats.clicvia.com/", MARIAGE = "https://mariage.clicvia.com/";
  const COMPTABLES = "https://comptables.clicvia.com/", CREDIT = "https://outils.clicvia.com/credit/";
  const AIDE_HONNEUR = ["Se faire aider pour le dossier : trouver un comptable près de chez vous (annuaire gratuit)", "المساعدة في إعداد الملف: إيجاد محاسب قريب منك (دليل مجاني)", COMPTABLES, "lien-comptables"];
  const CALCUL_CREDIT = ["Comparer avec un crédit bancaire classique (calculateur gratuit)", "المقارنة مع قرض بنكي عادي (حاسبة مجانية)", CREDIT, "lien-outils"];
  const RELIRE = ["Faire relire ce contrat par un avocat ou un notaire près de chez vous (annuaire gratuit)", "مراجعة هذا العقد من قبل محام أو عدل إشهاد قريب منك (دليل مجاني)"];
  // Liens vers nos autres sites (15/12/2026, demande d'Ahmed « relier les sites ») : 5e valeur = adresse de la page arabe (pas de « ?lang=ar »),
  // clic compté « lien-site-<cible>/<slug> ». Une fois par page (§ 42). Le site visa est en français seulement : même adresse pour les deux langues.
  const VOITURE = "https://voiture.clicvia.com/", VISA = "https://visa.clicvia.com/";
  const LIEN_VISA = ["Visa depuis la Tunisie : documents et rendez-vous, pays par pays (gratuit)", "التأشيرة من تونس: الوثائق والمواعيد حسب البلد (مجاني، بالفرنسية)", VISA, "lien-site-visa", VISA];
  const ANNUAIRE = {
    "vente-voiture": [RELIRE, ["Frais de mutation de la carte grise (ATTT) et papiers à réunir : calcul gratuit", "معاليم نقل ملكية البطاقة الرمادية والوثائق اللازمة: حساب مجاني", VOITURE + "achat-vente/", "lien-site-voiture", VOITURE + "ar/achat-vente/"]],
    "vente-moto": [RELIRE, ["Motos d'occasion : annonces et avis sur le prix (gratuit)", "الدراجات النارية المستعملة: إعلانات ورأي في السعر (مجاني)", VOITURE, "lien-site-voiture", VOITURE + "ar/"]],
    "procuration-conduite-vehicule": [["Vignette, visite technique, assurance : les dates de votre voiture (gratuit)", "معلوم الجولان، الفحص الفني، التأمين: مواعيد سيارتك (مجاني)", VOITURE + "echeances/", "lien-site-voiture", VOITURE + "ar/echeances/"]],
    "attestation-de-prise-en-charge": [LIEN_VISA], "autorisation-de-voyage-mineur": [LIEN_VISA], "location-maison": [RELIRE], "bail-commercial": [RELIRE], "promesse-de-vente-immobiliere": [RELIRE], "contrat-de-travail": [RELIRE],
    "reconnaissance-de-dette": [["Faire relire ce document par un avocat ou un notaire près de chez vous (annuaire gratuit)", "مراجعة هذه الوثيقة من قبل محام أو عدل إشهاد قريب منك (دليل مجاني)"]],
    "divorce": [["Trouver un avocat près de chez vous (annuaire gratuit)", "إيجاد محام قريب منك (دليل مجاني)"]],
    "traite-lettre-de-change": [["Un doute avant de signer une traite ? Trouver un avocat près de chez vous (annuaire gratuit)", "شك قبل إمضاء كمبيالة؟ إيجاد محام قريب منك (دليل مجاني)"]],
    "civp-karama-service-civil": [["Une question sur votre contrat ? Trouver un avocat près de chez vous (annuaire gratuit)", "سؤال حول عقدك؟ إيجاد محام قريب منك (دليل مجاني)"]],
    "facture-electronique-el-fatoora": [["Se faire aider pour l'adhésion et les factures : trouver un comptable près de chez vous (annuaire gratuit)", "المساعدة في الانخراط والفواتير: إيجاد محاسب قريب منك (دليل مجاني)", COMPTABLES, "lien-comptables"]],
    "pret-d-honneur": [AIDE_HONNEUR, CALCUL_CREDIT], "demande-pret-d-honneur": [AIDE_HONNEUR, CALCUL_CREDIT],
    "mariage": [["Trouver un notaire (عدل إشهاد) près de chez vous (annuaire gratuit)", "إيجاد عدل إشهاد قريب منك (دليل مجاني)"],
                ["Prestataires de mariage (annuaire gratuit)", "مزودو خدمات الأعراس (دليل مجاني)", MARIAGE, "lien-mariage"]]
  };
  // Bouton vers l'annuaire « Avocats et notaires » (demande d'Ahmed du 06/10/2026 : liens entre site et moteur), à la fin
  // de la rangée des catégories de l'accueil (+ en-tête et pied dessinés par page.js). Bordure dorée, logo copié dans le site (CSP).
  // § 73 (16/12/2026, robot liens-sites) : un lien par langue (data-l), la page arabe mène à avocats.clicvia.com/ar/
  const LIEN_AVOCATS = [["fr", AVOCATS, "Avocats et notaires"], ["ar", AVOCATS + "ar/", "محامون وعدول"]].map(([L, u, t]) =>
    `<a data-l="${L}" class="cat-annuaire" href="${u}" rel="noopener noreferrer" target="_blank" data-annuaire="lien-site/avocats"><img src="assets/logo-avocats-notaires.svg" alt="" width="20" height="20">${t}</a>`).join("");
  const lienAnnuaire = (slug, [fr, ar, url = AVOCATS, ev = "lien-avocats", urlAr], i) =>
    `<p class="${i ? "annuaire-second" : "annuaire-lien"}">${[["fr", fr, url], ["ar", ar, urlAr || url + "?lang=ar"]].map(([L, t, u]) =>
      `<a data-l="${L}" href="${u}" rel="noopener noreferrer" target="_blank" data-annuaire="${ev}/${slug}">${esc(L === "ar" ? isoler(t) : t)}</a>`).join("")}</p>`;
  const encartAnnuaire = d => ANNUAIRE[d.slug] ? `<aside class="carte annuaire" id="annuaire">
  ${ANNUAIRE[d.slug].map((x, i) => lienAnnuaire(d.slug, x, i)).join("\n  ")}
${ANNUAIRE[d.slug].some(x => !x[4]) ? `  <p class="note">${bi("Annuaire gratuit par gouvernorat, sans classement ni recommandation.", "دليل مجاني حسب الولاية، دون ترتيب ولا توصية.")}</p>\n` : ""}</aside>\n` : "";
  const CSP = `default-src 'self'; script-src 'self' https://gc.zgo.at; style-src 'self'; font-src 'self'; img-src 'self' data: ${COMPTEUR}; connect-src 'self' ${COMPTEUR} https://pass-compteur.clicvia.com ${FORMSPREE} ${EMAIL_API}; object-src 'none'; base-uri 'self'; form-action 'self' ${FORMSPREE}; upgrade-insecure-requests`;

  // SEO (08/11/2026, plan d'Ahmed pour tous les sites) : Google coupe les titres vers 60-70 caractères et les descriptions vers 160 :
  // le suffixe « – نماذج… » / « | … » saute si le titre dépasse, puis coupe à un séparateur ; description coupée en fin de phrase
  function titreSeo(t, maxi = 70) {
    if (t.length <= maxi) return t;
    for (const sep of [" – ", " | "]) { const i = t.lastIndexOf(sep); if (i > 0 && t.length - i <= 45 && t.slice(0, i).trim().length <= maxi) return t.slice(0, i).trim(); }
    let base = t.split(/ – | \| /)[0].trim();
    if (base.length <= maxi) return base;
    for (const sep of [" : ", " (", " — ", ", "]) { const i = base.lastIndexOf(sep, maxi); if (i >= 25) return base.slice(0, i).replace(/[\s,;:—-]+$/, ""); }
    return base.slice(0, maxi - 1).replace(/\s+\S*$/, "").replace(/[\s,;:—(-]+$/, "") + "…";
  }
  function descSeo(d, maxi = 165) {
    if (d.length <= maxi) return d;
    const c = d.slice(0, maxi), i = Math.max(c.lastIndexOf(". "), c.lastIndexOf("۔ "));
    return i >= 60 ? c.slice(0, i + 1) : c.slice(0, maxi - 1).replace(/\s+\S*$/, "").replace(/[\s,;:—(،-]+$/, "") + "…";
  }
  function tete({ titre, desc, chemin, racine, scripts, jsonld }) {
    // BING.FR (10/12/2026) : le titre de la page bilingue devient celui de la page française (la page arabe prend son H1) :
    // suffixe arabe retiré, ≤ 60 caractères sans coupe au milieu (titreFr de langues.mjs) ; description ≤ 155
    titre = titreFr(titre.replace(/\s+[–—|]\s+[^–—|]*[؀-ۿ][^–—|]*$/, "")); desc = descSeo(desc, 155);
    return `<!doctype html>
<html translate="no" lang="fr" dir="ltr" data-racine="${racine}" class="ds">
<head>
<meta charset="utf-8">
<meta name="google" content="notranslate">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="robots" content="noai, noimageai">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${URL}${chemin}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Documents Tunisie">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${URL}${chemin}">
<meta property="og:locale" content="fr_FR"><meta property="og:locale:alternate" content="ar_AR">
<meta property="og:image" content="${URL}assets/og-image-v3.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${racine}assets/logo.svg" type="image/svg+xml">
<link rel="manifest" href="${racine}manifest.webmanifest">
<link rel="apple-touch-icon" href="${racine}assets/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Documents TN">
<meta name="theme-color" content="#8C2B3A">
<!-- clicvia-ds (§ 91, lot 3, 17/12/2026) : design system commun de tous les sites Clicvia, police hébergée dans le site (plus de Google Fonts) -->
<link rel="preload" href="${racine}assets/clicvia-ds/fonts/figtree-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${racine}assets/clicvia-ds/clicvia-ds.css?v=${V}">
<link rel="stylesheet" href="${racine}assets/style.css?v=${V}">
${scripts.map(s => `<script defer src="${racine}assets/${s}?v=${V}"></script>`).join("\n")}
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
<script data-goatcounter="${COMPTEUR}/count" async src="https://gc.zgo.at/count.js"></script>
</head>`;
  }
  const corpsDebut = (attrs = "") => `<body${attrs}>
<header class="entete" id="entete"></header>
<div class="alerte-age" id="alerte-age" hidden><div class="wrap"></div></div>`;
  const pied = `<footer id="pied" class="ds-pied"></footer>\n</body>\n</html>\n`;
  function hero({ photo, racine, fil, h1, intro, pastilles = [] }) {
    const c = CREDITS[photo];
    return `<section class="hero">
  <img class="hero-photo" src="${racine}${c.fichier}" alt="" width="1400" height="588">
  <div class="wrap">
    ${fil ? `<p class="fil">${fil}</p>` : ""}
    <h1>${h1}</h1>
    <p class="intro">${intro}</p>
    <div class="pastilles">${pastilles.join("")}<span class="maj">${bi("Vérifié le", "تم التثبت في")}&nbsp;<span data-maj>${MAJ}</span></span></div>
  </div>
  <p class="credit-photo" dir="ltr">Photo / صورة : ${esc(c.auteur)}, <a href="${esc(c.source)}" rel="noopener noreferrer" target="_blank">${esc(c.licence)}</a>, Wikimedia Commons</p>
</section>`;
  }
  const sourcesHTML = keys => `<ul class="sources">${keys.map(k => `<li><a href="${SOURCES[k].url}" rel="noopener noreferrer" target="_blank">${bi(SOURCES[k].fr, SOURCES[k].ar)}</a></li>`).join("")}</ul>`;
  const listeBi = o => o.fr.length ? `<ul class="liste" data-l="fr">${o.fr.map(x => `<li>${esc(x)}</li>`).join("")}</ul><ul class="liste" data-l="ar">${o.ar.map(x => `<li>${esc(isoler(x))}</li>`).join("")}</ul>` : "";
  const h2 = (ic, fr, ar) => `<h2><span class="ic">${svg(ICONES[ic])}</span>${bi(fr, ar)}</h2>`;
  const elision = t => (/^[aeiouéèêh]/i.test(t) ? "d'" : "de ") + t.charAt(0).toLowerCase() + t.slice(1);

  /* ---------------- Pass Journée (assets/pass.js ; accord écrit d'Ahmed du 06/10/2026) ----------------
     1 PDF gratuit par jour et par appareil ; Pass Journée 7 DT = tous les documents pendant 24 heures.
     Bouton « Pass Journée » seulement sur les pages de modèle (près du téléchargement) et sur pass/ : JAMAIS sur l'accueil. */
  // 25/11/2026 (parcours commun des Pass, règle § 70) : le code de commande est créé AU FORMULAIRE (assets/pass.js) ;
  // il est le motif du paiement, il est dans le message WhatsApp, et c'est lui qui s'ouvre dès réception du paiement.
  // Textes COMMUNS du parcours d'achat (30/11/2026, Ahmed : « tous les sites ont la même chose ») : bouton « J'ai payé : envoyer la capture du reçu »,
  // « Sans capture… », numéro de commande, filet, « Nouvelle commande », étapes du paiement… ne s'écrivent JAMAIS ici : ils viennent du module commun
  // (assets/pass-commun.js, bloc PARCOURS, lu par tools/pass_commun_textes.mjs) et sont marqués data-pc ; le message WhatsApp de la preuve
  // (prix, code, formule, nom) est écrit par le module. Changer un texte = le module (projets-ahmed), jamais ici.
  const PARCOURS = lirePC(join(root, "assets", "pass-commun.js"));
  const PC = cle => marquePC(cle, ["fr", "ar"], PARCOURS);
  const PHRASE_CODE = PC("phraseCode")
    // e-mail automatique EN SERVICE (25/11/2026) : phrase cachée dans la page, montrée par assets/pass.js (EMAIL_AUTO = true) ; jamais promise sans le script
    + `<span class="email-auto" data-email-auto hidden> ${PC("phraseEmail")}</span>`;
  const FILET = `<p class="filet">${PC("filet")}</p>`;
  const ENSUITE = `<p class="ensuite">${bi("Ensuite : dès que vous touchez « J'ai payé » (bouton vert), votre Pass Journée s'ouvre tout de suite sur ce téléphone pendant 24 heures, le temps de vérifier votre paiement. Une fois le paiement vérifié, votre numéro de commande devient votre code d'accès : revenez sur cette page (le site l'essaie tout seul), ou tapez-le dans « J'ai un code » ou sur la page du document.", "بعد ذلك: بمجرد الضغط على «دفعت» (الزر الأخضر)، تُفتح باقة اليوم فورًا على هذا الهاتف لمدة ⁨24⁩ ساعة، ريثما نتثبّت من دفعتك. بعد التثبت من الدفع يصبح رقم طلبك رمز دخولك: عد إلى هذه الصفحة (يجرّبه الموقع وحده)، أو اكتبه في «لدي رمز» أو في صفحة الوثيقة.")}</p>`;
  const NOUVELLE = id => `<button type="button" class="btn-clair nouvelle-commande" id="${id}">${PC("nouvelleCommande")}</button>`;
  const formCode = id => `<form class="code-form" id="${id}" novalidate>
      <label class="abo-etiquette" for="${id}-saisie">${bi("Votre code d'accès (8 caractères)", "رمز الدخول (8 حروف وأرقام)")}</label>
      <input type="text" id="${id}-saisie" name="code" required maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false">
      <button type="submit" class="btn-pro">${bi("Activer mon Pass", "تفعيل الباقة")}</button>
      <p class="code-status" role="status" aria-live="polite"></p>
    </form>`;
  // 25/11/2026 (décision d'Ahmed, PAS de gratuité) : sous « Télécharger le PDF », une phrase LIÉE AU DOCUMENT de la page
  // (« Besoin d'une autre procuration aujourd'hui, ou d'un autre document ? ») au lieu du texte général ; clic compté (data-clic, page.js).
  // AUTRE = [français avec son article, arabe accordé] ; un modèle sans ligne ici arrête la construction (jamais de phrase fausse).
  const AUTRE = {
    "procuration-conduite-vehicule": ["une autre procuration de conduite", "توكيل سياقة آخر"],
    "attestation-de-travail": ["une autre attestation de travail", "شهادة عمل أخرى"],
    "demande-de-conge": ["une autre demande de congé", "مطلب عطلة آخر"],
    "lettre-de-demission": ["une autre lettre de démission", "مطلب استقالة آخر"],
    "demande-d-emploi": ["une autre demande d'emploi", "مطلب شغل آخر"],
    "demande-de-stage": ["une autre demande de stage", "مطلب تربص آخر"],
    "lettre-de-motivation": ["une autre lettre de motivation", "رسالة دوافع أخرى"],
    "autorisation-de-voyage-mineur": ["une autre autorisation de voyage", "ترخيص سفر آخر"],
    "attestation-de-prise-en-charge": ["une autre attestation de prise en charge", "شهادة تكفّل أخرى"],
    "declaration-sur-l-honneur": ["une autre déclaration sur l'honneur", "تصريح على الشرف آخر"],
    "demande-de-transfert-eleve": ["une autre demande de transfert", "مطلب نقلة آخر"],
    "reclamation-administration": ["une autre réclamation", "شكاية أخرى"],
    "resiliation-de-bail": ["une autre résiliation de bail", "إعلام بفسخ كراء آخر"],
    "reconnaissance-de-dette": ["une autre reconnaissance de dette", "اعتراف بدين آخر"],
    "procuration": ["une autre procuration", "توكيل آخر"],
    "attestation-d-hebergement": ["une autre attestation d'hébergement", "شهادة إيواء أخرى"],
    "recu-de-loyer": ["un autre reçu", "وصل آخر"],
    "resiliation-internet-telephone": ["une autre résiliation d'abonnement", "مطلب فسخ اشتراك آخر"],
    "demande-pret-d-honneur": ["une autre demande de prêt d'honneur", "مطلب قرض على الشرف آخر"],
    "demande-acces-information": ["une autre demande d'accès à l'information", "مطلب نفاذ إلى معلومة آخر"],
    "recours-acces-information": ["un autre recours", "مطلب تظلّم آخر"],
    "requete-inai-acces-information": ["une autre requête à l'Instance d'accès à l'information", "عريضة أخرى لدى هيئة النفاذ إلى المعلومة"],
    "requisition-immatriculation-fonciere": ["une autre réquisition d'immatriculation", "مطلب تسجيل عقار آخر"],
    "demande-mise-a-jour-titre-foncier": ["une autre demande de mise à jour d'un titre foncier", "مطلب تحيين رسم عقاري آخر"],
    "promesse-de-vente-immobiliere": ["une autre promesse de vente", "وعد بالبيع آخر"],
    "vente-voiture": ["un autre contrat de vente de voiture", "عقد بيع سيارة آخر"],
    "vente-moto": ["un autre contrat de vente de moto", "عقد بيع دراجة نارية آخر"],
    "location-maison": ["un autre contrat de location", "عقد كراء آخر"],
    "bail-commercial": ["un autre bail commercial", "عقد كراء محل تجاري آخر"] };
  const PASS_MODELE = d => { const a = AUTRE[d.slug];
    if (!a) throw new Error(`phrase du Pass manquante pour le modèle « ${d.slug} » (ajouter une ligne à AUTRE dans tools/generer.mjs)`);
    return `  <p class="pass-lien" id="pass-lien"><span class="pass-accroche" id="pass-accroche">${bi(`Besoin d'${a[0]} aujourd'hui, ou d'un autre document\u00a0?`, `تحتاج إلى ${a[1]} اليوم، أو إلى وثيقة أخرى؟`)}</span><a class="btn-pass" href="../pass/" target="_blank" rel="noopener" data-clic="pass-modele">${bi("Pass Journée 7 DT : tous les documents pendant 24 heures", "باقة اليوم 7 د: كل الوثائق طيلة 24 ساعة")}</a><span class="petit">${bi("1 document PDF gratuit par jour sur ce téléphone.", "وثيقة PDF واحدة مجانية كل يوم على هذا الهاتف.")}</span></p>
  <p class="pass-actif" id="pass-actif" role="status" hidden></p>
  <div class="pass-bloque abo" id="pass-bloque" tabindex="-1" hidden>
    <h3>${bi("Vous avez téléchargé votre document gratuit du jour", "لقد حمّلت وثيقتك المجانية لهذا اليوم")}</h3>
    <p>${bi("Chaque jour, 1 document PDF est gratuit sur ce téléphone. Pour télécharger celui-ci aujourd'hui :", "كل يوم، وثيقة PDF واحدة مجانية على هذا الهاتف. لتحميل هذه الوثيقة اليوم:")}</p>
    <a class="btn-pro" href="../pass/" target="_blank" rel="noopener" data-clic="pass-blocage">${bi("Pass Journée 7 DT : tous les documents pendant 24 heures", "باقة اليوم 7 د: كل الوثائق طيلة 24 ساعة")}</a>
    <p class="demain">${bi("Sinon, revenez demain : un nouveau document gratuit vous attend.", "وإلا، عد غدًا: وثيقة مجانية جديدة في انتظارك.")}</p>
    <p class="petit">${bi("Ce que vous avez écrit reste sur cette page : le Pass s'ouvre dans un nouvel onglet.", "ما كتبته يبقى في هذه الصفحة: الباقة تُفتح في نافذة جديدة.")}</p>
    <details class="pass-code"><summary>${bi("J'ai déjà un code", "لدي رمز")}</summary>
    ${formCode("code-modele")}
    </details>
  </div>`; };
  // Étape de paiement COMMUNE (30/11/2026, règle § 74) : D17, izi, Flouci, Wafacash, « ? », cases jaunes… écrite par etapePaiement du module
  // commun (assets/pass-commun.js, bloc PAIEMENT), jamais ici. dlPaiement : avant la commande (motif expliqué, remplacé par le code par
  // assets/pass-reglages.js) ; dlPaiementCode : page d'une commande (motif = le code, rempli par le module dans data-code).
  const PAIEMENT = lirePaiement(join(root, "assets", "pass-commun.js"));
  const MONTANT = bi("7 DT (Pass Journée, 24 heures)", "7 د (باقة اليوم، 24 ساعة)");
  const dlPaiement = etapePaiement(PARCOURS, PAIEMENT, ["fr", "ar"], "../", MONTANT,
    `<strong class="motif-code">${bi("votre code de commande", "رقم طلبك")}</strong><span class="motif-aide"> ${bi("(il s'affiche dès l'envoi du formulaire)", "(يظهر بمجرد إرسال الاستمارة)")}</span>`);
  const dlPaiementCode = etapePaiement(PARCOURS, PAIEMENT, ["fr", "ar"], "../", MONTANT, null);
  const btnWa = id => `<a class="btn-wa" id="${id}" href="https://wa.me/21624321390" data-preuve target="_blank" rel="noopener noreferrer">${WHATSAPP}${PC("boutonPreuve")}</a><p class="petit sans-capture">${PC("sansCapturePass")}</p>`;

  const out = {};
  const tous = [...DOCS, ...CONTRATS, ...GUIDES];

  /* ---------------- pages des documents ---------------- */
  for (const d of tous) {
    const k = cat(d.cat), racine = "../";
    const titre = d.guide
      ? `${d.titre.fr}${/Tunisie/.test(d.titre.fr) ? "" : " (Tunisie)"} – guide gratuit, français et arabe – ${d.titre.ar}`
      : d.contrat
      ? `${d.titre.fr.replace(" : les étapes", "")} en Tunisie : les étapes (légalisation, enregistrement) – ${d.titre.ar.split(":")[0]}`
      : `Modèle gratuit ${elision(d.titre.fr)} en Tunisie (PDF, français et arabe) – ${d.titre.ar}`;
    const desc = `${d.contrat || d.guide ? "Guide gratuit" : "Modèle gratuit"}. ${d.bref.fr.length > 150 ? d.bref.fr.slice(0, d.bref.fr.lastIndexOf(" ", 147)) + "…" : d.bref.fr}`;   // 21/11/2026 : plus de titre arabe ici (page française seule ; la page ar/ a sa description arabe)
    const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faq.flatMap(q => ["fr", "ar"].map(L => ({
      "@type": "Question", name: q[L][0], acceptedAnswer: { "@type": "Answer", text: q[L][1] } }))) };
    const fil = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Documents Tunisie", item: URL },
      { "@type": "ListItem", position: 2, name: d.titre.fr, item: URL + d.slug + "/" }] };
    const L = d.legal;
    const fait = (ic, frT, arT, val) => `<div class="fait"><b>${svg(ICONES[ic])}${bi(frT, arT)}</b><span class="val">${val}</span></div>`;
    const oui = x => `<span class="${OUI[x][2]}">${bi(OUI[x][0], OUI[x][1])}</span>`;
    const pastilles = d.guide ? [`<span class="pastille">${bi("Explication seulement", "شرح فقط")}</span>`] : [
      `<span class="pastille">${bi("Légalisation : ", "التعريف بالإمضاء: ")}${bi(OUI[L.legalisation][0], OUI[L.legalisation][1])}</span>`,
      d.contrat ? `<span class="pastille">${bi("Enregistrement : oui", "التسجيل: نعم")}</span>` : `<span class="pastille">${bi("1 PDF gratuit par jour", "PDF مجاني واحد كل يوم")}</span>`];
    let s = tete({ titre, desc, chemin: d.slug + "/", racine, scripts: d.contrat || d.guide ? ["page.js"] : ["documents.js", "page.js", "modele.js", "pass.js"], jsonld: [faq, fil] });
    s += corpsDebut(d.guide ? ` data-guide="${d.slug}"` : d.contrat ? ` data-contrat="${d.slug}"` : ` data-doc="${d.slug}"`) + "\n";
    s += hero({ photo: k.photo, racine, fil: `<a href="../">${bi("Accueil", "الرئيسية")}</a> › ${bi(k.fr, k.ar)}`,
      h1: d.contrat || d.guide ? bi(d.titre.fr, d.titre.ar) : bi(`Modèle ${elision(d.titre.fr)}`, `نموذج ${d.titre.ar}`),
      intro: bi(d.court.fr, d.court.ar), pastilles });
    s += `\n<main class="wrap chevauche">
<section class="carte" id="bref">
  ${h2("info", "En bref", "باختصار")}
  <p class="bref">${bi(d.bref.fr, d.bref.ar)}</p>
  <div class="faits">
    ${d.guide ? "" : `${fait("municipalite", "Légalisation", "التعريف بالإمضاء", oui(L.legalisation))}
    ${fait("recette", "Enregistrement", "التسجيل", oui(L.enregistrement))}`}
    ${fait("liste", "Coût", "الكلفة", bi(L.cout.fr, L.cout.ar))}
    ${fait("horloge", "Délai", "الأجل", bi(L.delai.fr, L.delai.ar))}
  </div>
  ${L.legalisation !== "non" ? `<p class="note">${bi(LEG_SUPPR.fr, LEG_SUPPR.ar)}</p>` : ""}
</section>\n`;
    if (d.guide) {
      s += `<section class="carte contrat-bientot" id="explication-seulement">
  ${h2("info", "Explication seulement", "شرح فقط")}
  ${d.modele ? (m => `<p>${bi("Cette page explique les règles et les étapes à partir des textes officiels. Le dépôt se fait auprès de l'organisme concerné ; pour préparer votre demande :", "تشرح هذه الصفحة القواعد والمراحل انطلاقا من النصوص الرسمية. يتم الإيداع لدى الجهة المعنية؛ ولإعداد مطلبك:")}</p>
  <p class="annuaire-lien"><a href="../${m.slug}/">${bi("Modèle gratuit : " + m.titre.fr.charAt(0).toLowerCase() + m.titre.fr.slice(1) + " (PDF, français et arabe) →", "نموذج مجاني: " + m.titre.ar + " ←")}</a></p>`)(DOCS.find(x => x.slug === d.modele))
    : `<p>${bi("Cette page explique les règles et les étapes à partir des textes officiels. Il n'y a pas de modèle à remplir : pour votre cas personnel, adressez-vous à l'administration concernée ou à un avocat.",
           "تشرح هذه الصفحة القواعد والمراحل انطلاقا من النصوص الرسمية. لا يوجد نموذج للتعمير: لوضعيتك الخاصة، توجه إلى الإدارة المعنية أو إلى محام.")}</p>`}
</section>
`;
      // schéma SPÉCIMEN dessiné par nous, cases numérotées + légende (ex. traite, demande d'Ahmed du 07/10/2026)
      if (d.schema) { const S = d.schema, QUI = { T: ["le tireur", "الساحب"], A: ["le tiré", "المسحوب عليه"], G: ["le garant", "الضامن"] };
        s += `<section class="carte protege" id="schema">
  ${h2("remplir", "Case par case", "خانة بخانة")}
  <p>${bi("Schéma (spécimen) du formulaire vendu en librairie et à la banque. Chaque numéro est expliqué en dessous. Couleurs : bleu = le tireur remplit, vert = le tiré, violet = le garant, gris = la banque.", "رسم توضيحي (نموذج) للمطبوعة التي تباع بالمكتبات وبالبنوك. كل رقم مشروح أسفله. الألوان: الأزرق = يعمّره الساحب، الأخضر = المسحوب عليه، البنفسجي = الضامن، الرمادي = البنك.")}</p>
  <figure class="schema-doc"><img src="../assets/illustrations/${S.img}?v=${V}" width="${S.l}" height="${S.h}" alt="${esc(S.alt.fr)}" data-ar-alt="${esc(S.alt.ar)}" loading="lazy"></figure>
  <p class="petit schema-glisser">${bi("Sur téléphone : faites glisser le schéma vers la gauche pour tout voir.", "على الهاتف: اسحب الرسم نحو اليسار لرؤية كل شيء.")}</p>
  <ol class="cases">${S.cases.map(c => `<li class="qui-${c.qui}"><span class="num">${c.n}</span><span><b>${bi(QUI[c.qui][0], QUI[c.qui][1])}</b> · ${bi(c.fr, c.ar)}</span></li>`).join("")}</ol>
  <p class="note">${bi(S.gris.fr, S.gris.ar)}</p>
</section>
`; }
    } else if (d.contrat) {
      const utiles = DOCS.filter(x => x.cat === d.cat);
      s += `<section class="carte contrat-bientot" id="modele-a-venir">
  ${h2("cadenas", "Pas de modèle pour ce contrat", "لا يوجد نموذج لهذا العقد")}
  <p>${bi("Ce contrat a des règles particulières : il n'a pas de modèle sur ce site. Faites-le rédiger ou relire par un avocat.",
           "لهذا العقد قواعد خاصة: ليس له نموذج في هذا الموقع. اطلب من محام تحريره أو مراجعته.")}</p>
  ${utiles.length ? `<p>${bi("Documents utiles déjà disponibles :", "وثائق مفيدة متوفرة الآن:")}</p><ul class="liste">${utiles.map(x => `<li><a href="../${x.slug}/">${bi(x.titre.fr, x.titre.ar)}</a></li>`).join("")}</ul>` : ""}
</section>\n`;
    } else {
      if (d.attention) s += `<section class="carte averifier" id="attention">
  ${h2("alerte", "Important avant de remplir", "مهم قبل التعمير")}
  <p>${bi(d.attention.fr, d.attention.ar)}</p>
  ${d.guidePlus ? `<p><a href="../${d.guidePlus}/">${bi("Toutes les conditions et les étapes →", "كل الشروط والمراحل ←")}</a></p>` : ""}
</section>
`;
      // pas d'exemple rempli (spécimen) : retiré le 07/10/2026 à la demande d'Ahmed (on pouvait lire et recopier le document sans le télécharger)
      // aperçu AVANT « Remplir le modèle », fenêtre réduite. Document gratuit du jour déjà pris : la fenêtre reste, le document y est
      // figé et brouillé (illisible), avec un tampon « Pass Journée » qui secoue comme la cloche du site de l'eau (demande d'Ahmed, 07/10/2026)
      s += `<section class="carte" id="apercu-carte">
  ${h2("liste", "Aperçu du document", "معاينة الوثيقة")}
  <div class="apercu-cadre">
  <div class="apercu protege" id="apercu" aria-live="polite"></div>
  <div class="apercu-tampon" id="apercu-bloque" hidden>
    <span class="tampon-titre">${bi("Pass Journée", "باقة اليوم")}</span>
    <span class="tampon-sous">${bi("Votre document gratuit du jour est déjà utilisé. Payez le Pass pour télécharger et voir l'aperçu de plusieurs documents.", "استعملت وثيقتك المجانية لهذا اليوم. ادفع الباقة لتحميل ومعاينة عدة وثائق.")}</span>
    <a href="../pass/" target="_blank" rel="noopener" data-clic="pass-apercu">${bi("7 DT : tous les documents pendant 24 heures", "7 د: كل الوثائق طيلة 24 ساعة")}</a>
    <span class="tampon-demain">${bi("ou revenez demain", "أو عد غدًا")}</span>
  </div>
  </div>
</section>
<section class="carte" id="remplir">
  ${h2("remplir", "Remplir le modèle", "تعمير النموذج")}
  <p class="conseil">${bi("Langue du document :", "لغة الوثيقة:")}</p>
  <div class="choix" id="langue-doc" data-nom="langue-doc"><button type="button" data-v="fr">Français</button><button type="button" data-v="ar">العربية</button><button type="button" data-v="deux">${bi("Les deux", "الاثنتان")}</button></div>
  <p class="conseil">${bi("Pour un document en arabe, écrivez les noms et adresses en arabe. Rien n'est envoyé : tout reste dans votre téléphone.", "لوثيقة بالعربية، اكتب الأسماء والعناوين بالعربية. لا يُرسل أي شيء: كل شيء يبقى في هاتفك.")}</p>
  <form id="formulaire" novalidate autocomplete="off"></form>
  <noscript><p>${bi("Activez JavaScript pour remplir le modèle.", "فعّل JavaScript لتعمير النموذج.")}</p></noscript>
  <p class="erreurs" id="erreurs" role="alert" hidden></p>
  <button class="bouton" type="button" id="telecharger">${svg(ICONES.pdf)}${bi("Télécharger le PDF", "تحميل ملف PDF")}</button>
  <a class="voir-apercu" id="voir-apercu" href="#apercu-carte">${bi("↑ Voir l'aperçu", "↑ معاينة الوثيقة")}</a>
  <p class="aide-pdf">${bi("Dans la fenêtre qui s'ouvre, choisissez « Enregistrer au format PDF ».", "في النافذة التي تظهر، اختر « حفظ بصيغة PDF ».")}</p>
${PASS_MODELE(d)}
</section>
<p class="avert">${bi("Modèle indicatif — ce site n'est pas officiel et ne remplace pas un avocat. Relisez le document avant de le signer.", "نموذج استرشادي — هذا الموقع ليس رسميا ولا يعوض المحامي. أعد قراءة الوثيقة قبل إمضائها.")}</p>\n`;
    }
    s += encartAnnuaire(d);
    // « Les étapes » : petite rangée 1-2-3… de gauche à droite (titres courts ETAPES_COURTES, chaque case = lien vers #etape-N),
    // puis la liste détaillée avec ses explications (Ahmed, 22/10/2026 : on ajoute la rangée, on ne retire rien)
    s += `<section class="carte protege" id="etapes">
  ${h2("liste", "Les étapes", "المراحل")}
  <nav class="rangee-etapes" aria-label="${esc(d.etapes.length + " étapes")}"><ol>${d.etapes.map((e, i) => { const c = ETAPES_COURTES[e.fr[0]] || [e.fr[0], e.ar[0]]; return `<li><a href="#etape-${i + 1}"><span class="num">${i + 1}</span><span class="t">${bi(c[0], c[1])}</span></a></li>`; }).join("")}</ol></nav>${d.etapes.length >= 6 ? `<p class="rangee-glisser n${d.etapes.length}" aria-hidden="true">${bi(`↔ Glissez pour voir les ${d.etapes.length} étapes`, "↔ اسحب لرؤية كل المراحل")}</p>` : ""}
  <ol class="schema">${d.etapes.map((e, i) => `<li id="etape-${i + 1}"><span class="ic">${svg(ICONES[e.ic])}</span><div><h3>${bi(e.fr[0], e.ar[0])}</h3><p>${bi(e.fr[1], e.ar[1])}</p></div></li>`).join("")}</ol>
</section>
<div class="deux-col">
<section class="carte protege" id="pieces">${h2("garder", "Pièces à fournir", "الوثائق المطلوبة")}${listeBi(d.pieces)}</section>
<section class="carte protege" id="ou">${h2("lieu", "Où aller", "إلى أين تتوجه")}${listeBi(d.ou)}</section>
</div>
${d.pieges && d.pieges.fr.length ? `<section class="carte protege" id="pieges">${h2("alerte", "Pièges à éviter", "أخطاء يجب تجنبها")}${listeBi(d.pieges)}</section>` : ""}
${d.averifier.fr.length ? `<section class="carte averifier" id="a-verifier">${h2("verifier", "À vérifier", "يُتثبت منه")}<p class="note"><span class="etiquette">${bi("À vérifier", "يُتثبت منه")}</span> ${bi("Ces points n'ont pas encore été confirmés par un texte officiel : renseignez-vous sur place avant d'agir.", "هذه النقاط لم يتم تأكيدها بعد بنص رسمي: استفسر بعين المكان قبل القيام بأي إجراء.")}</p>${listeBi(d.averifier)}</section>` : ""}
<section class="carte" id="faq">
  ${h2("question", "Questions fréquentes", "أسئلة متكررة")}
  ${d.faq.map(q => `<details data-l="fr"><summary>${esc(q.fr[0])}</summary><p>${esc(q.fr[1])}</p></details><details data-l="ar"><summary>${esc(isoler(q.ar[0]))}</summary><p>${esc(isoler(q.ar[1]))}</p></details>`).join("\n  ")}
</section>
<section class="carte" id="sources">
  ${h2("livre", "Sources officielles", "المصادر الرسمية")}
  ${sourcesHTML(d.sources)}
  <p class="note">${bi("Vérifié le", "تم التثبت في")} <span data-maj>${MAJ}</span>. ${bi("Ce site n'est pas officiel. Les textes de loi font foi.", "هذا الموقع ليس رسميا. النصوص القانونية هي المرجع.")}</p>
</section>
<p><a class="partage" id="partage" href="https://wa.me/" rel="noopener noreferrer" target="_blank" data-fr="${esc(d.titre.fr + (d.guide ? " : explications gratuites" : " : modèle gratuit et étapes"))}" data-ar="${esc(d.titre.ar + (d.guide ? ": شرح مجاني" : ": نموذج مجاني والمراحل"))}">${WHATSAPP}${bi("Partager sur WhatsApp", "مشاركة عبر واتساب")}</a></p>
<h2 class="titre-section">${bi("Dans la même catégorie", "في نفس الصنف")}</h2>
<div class="docs">${tous.filter(x => x.cat === d.cat && x.slug !== d.slug).map(x => carteDoc(x, "../")).join("")}</div>
</main>
${pied}`;
    out[d.slug + "/index.html"] = s;
  }

  function carteDoc(x, racine) {
    const k = cat(x.cat);
    return `<a class="carte doc" href="${racine}${x.slug}/" data-cat="${x.cat}" data-cherche="${esc([x.titre.fr, x.titre.ar, x.court.fr, x.court.ar, k.fr, k.ar, x.motscles ? x.motscles.fr + " " + x.motscles.ar : ""].join(" "))}"><span class="ic">${svg(k.svg)}</span><span><h3>${bi(x.titre.fr, x.titre.ar)}</h3><p>${bi(x.court.fr, x.court.ar)}</p></span></a>`;
  }

  /* ---------------- accueil ---------------- */
  {
    const faq = { "@context": "https://schema.org", "@type": "WebSite", name: "Documents Tunisie", url: URL, inLanguage: ["fr", "ar"],
      publisher: { "@type": "Organization", name: "Clicvia", url: "https://clicvia.com/", sameAs: ["https://www.facebook.com/1327283777142447"] } };   // éditeur (21/11/2026, Google + IA)
    let s = tete({ titre: "Documents Tunisie — modèles à remplir, 1 PDF gratuit par jour (français et arabe) – نماذج وثائق تونسية",
      desc: "Modèles tunisiens à remplir sur téléphone : procuration, attestation de travail, demande de congé, autorisation de voyage… 1 PDF gratuit par jour en français ou en arabe, et les étapes officielles gratuites. نماذج بالعربية.",
      chemin: "", racine: "", scripts: ["son.js", "page.js", "avis.js"], jsonld: [faq] });
    s += corpsDebut() + "\n";
    s += hero({ photo: "accueil", racine: "", h1: `<span data-l="fr">${esc("Modèles de documents tunisiens,")}<br>${esc("à remplir sur téléphone")}</span><span data-l="ar">${esc("نماذج وثائق تونسية،")}<br>${esc("تُعمّر من الهاتف")}</span>`,   // 16/12/2026 TITRES.COURTS (§ 93) : titre en 2 lignes voulues
      intro: bi("Remplissez, téléchargez le PDF, suivez les étapes officielles. 1 document gratuit par jour.",
                "عمّر النموذج، حمّل ملف PDF واتبع المراحل الرسمية. وثيقة مجانية كل يوم.") });
    s += `\n<main class="wrap chevauche">
<div class="recherche">${svg(ICONES.loupe)}<input type="search" id="recherche" aria-label="Rechercher un document" data-ar-aria-label="ابحث عن وثيقة" autocomplete="off"></div>
<div class="cats">${CATEGORIES.map(k => `<button type="button" class="cat" data-cat="${k.id}">${svg(k.svg)}${bi(k.fr, k.ar)}</button>`).join("")}${LIEN_AVOCATS}</div>
<p class="compte-recherche" id="compte-recherche" role="status" aria-live="polite" hidden></p>
<p class="vide-recherche" id="aucun" hidden>${bi("Aucun document trouvé. Essayez un autre mot. Votre recherche est notée : les documents les plus demandés sont ajoutés au site.", "لم يتم العثور على أي وثيقة. جرّب كلمة أخرى. تم تسجيل بحثك: نضيف إلى الموقع الوثائق الأكثر طلبًا.")}</p>
<section class="bloc-docs"><h2 class="titre-section">${bi("Les documents les plus demandés", "الوثائق الأكثر طلبا")}</h2>
<div class="docs">${DOCS.filter(x => !x.grand).sort((a, b) => a.rang - b.rang).map(x => carteDoc(x, "")).join("")}</div></section>
<section class="bloc-docs"><h2 class="titre-section">${bi("Les grands contrats : vente et location", "العقود الكبرى: البيع والكراء")}</h2>
<p class="conseil">${bi("Modèles à remplir, avec toutes les étapes : légalisation, enregistrement, carte grise.", "نماذج للتعمير، مع كل المراحل: التعريف بالإمضاء، التسجيل، البطاقة الرمادية.")}</p>
<div class="docs">${[...DOCS.filter(x => x.grand).sort((a, b) => a.rang - b.rang), ...CONTRATS].map(x => carteDoc(x, "")).join("")}</div></section>
<section class="bloc-docs"><h2 class="titre-section">${bi("Démarches expliquées", "إجراءات مشروحة")}</h2>
<p class="conseil">${bi("Explication seulement, à partir des textes officiels : aucun modèle à remplir.", "شرح فقط، انطلاقا من النصوص الرسمية: لا يوجد نموذج للتعمير.")}</p>
<div class="docs">${GUIDES.map(x => carteDoc(x, "")).join("")}</div></section>
<section class="carte" id="comment">
  ${h2("info", "Comment ça marche ?", "كيف يعمل الموقع؟")}
  <div class="comment">
    <div><span class="ic"><span class="num">1</span>${svg(ICONES.remplir)}</span>${bi("Remplissez le formulaire", "عمّر الاستمارة")}</div>
    <div><span class="ic"><span class="num">2</span>${svg(ICONES.pdf)}</span>${bi("Téléchargez le PDF", "حمّل ملف PDF")}</div>
    <div><span class="ic"><span class="num">3</span>${svg(ICONES.municipalite)}</span>${bi("Suivez les étapes", "اتبع المراحل")}</div>
  </div>
  <p class="note"><a href="a-propos/" id="lien-fonctionnement">${bi("Tout savoir : comment fonctionne le site ? →", "← كل شيء عن الموقع: كيف يعمل الموقع؟")}</a></p>
</section>
<section class="carte" id="confiance">
  ${h2("bouclier", "Pourquoi nous faire confiance ?", "لماذا تثق بنا؟")}
  <ul class="sources" data-l="fr"><li>Les étapes viennent des <b>sources officielles</b> (ministères, ATTT, CNSS…), citées sur chaque page.</li><li>Ce qui n'est pas encore confirmé est marqué <b>« à vérifier »</b>, jamais inventé.</li><li>Le PDF est fabriqué <b>dans votre téléphone</b> : rien n'est envoyé ni enregistré.</li></ul>
  <ul class="sources" data-l="ar"><li>المراحل مأخوذة من <b>المصادر الرسمية</b> (الوزارات، الوكالة الفنية للنقل البري، الضمان الاجتماعي…)، ومذكورة في كل صفحة.</li><li>ما لم يتم تأكيده بعد يحمل عبارة <b>« يُتثبت منه »</b>، ولا نخترع أي معلومة.</li><li>يُصنع ملف ⁨PDF⁩ <b>في هاتفك</b>: لا يُرسل ولا يُحفظ أي شيء.</li></ul>
  <p class="note"><a href="a-propos/">${bi("Comment fonctionne le site ? Méthode, sources et limites →", "← كيف يعمل الموقع؟ المنهجية والمصادر والحدود")}</a></p>
</section>
${AVIS}
<p class="avert">${bi("Site non officiel : les modèles sont indicatifs et ne remplacent pas un avocat.", "موقع غير رسمي: النماذج استرشادية ولا تعوض المحامي.")}</p>
</main>
${pied}`;
    out["index.html"] = s;
  }

  /* ---------------- à propos ---------------- */
  {
    let s = tete({ titre: "Comment fonctionne le site ? — Documents Tunisie", desc: "Comment fonctionne Documents Tunisie : modèles gratuits à remplir, PDF fait dans le téléphone, étapes officielles, Pass Journée, vos données, sources et limites.",
      chemin: "a-propos/", racine: "../", scripts: ["page.js"], jsonld: [] });
    s += corpsDebut() + "\n";
    s += hero({ photo: "administration", racine: "../", fil: `<a href="../">${bi("Accueil", "الرئيسية")}</a>`, h1: bi("Comment fonctionne le site ?", "كيف يعمل الموقع؟"),
      intro: bi("Ce que fait ce site, comment s'en servir, d'où viennent les informations et ce qu'il ne fait pas.", "ما يقدمه هذا الموقع، كيف تستعمله، ومن أين تأتي المعلومات، وما لا يقوم به.") });
    s += `\n<main class="wrap chevauche">
<section class="carte">${h2("info", "Ce que fait ce site", "ما يقدمه الموقع")}
  <p data-l="fr">Documents Tunisie propose des <b>modèles</b> de documents courants (procurations, attestations, demandes, reçus…) à remplir sur téléphone, en <b>français et en arabe</b>, et explique gratuitement <b>les étapes</b> après la signature : légalisation, enregistrement, administration à contacter, pièces à apporter. <b>1 document PDF est gratuit chaque jour</b> sur chaque téléphone ; le <a href="../pass/">Pass Journée</a> (7 DT) donne tous les documents pendant 24 heures.</p>
  <p data-l="ar">يقدم موقع وثائق تونس <b>نماذج</b> لوثائق متداولة (توكيلات، شهائد، مطالب، وصولات…) تُعمّر من الهاتف، <b>بالعربية والفرنسية</b>، ويشرح مجانًا <b>المراحل</b> بعد الإمضاء: التعريف بالإمضاء، التسجيل، الإدارة المعنية، الوثائق المطلوبة. <b>وثيقة ⁨PDF⁩ واحدة مجانية كل يوم</b> على كل هاتف؛ و<a href="../pass/">باقة اليوم</a> (⁨7⁩ د) تمنح كل الوثائق طيلة ⁨24⁩ ساعة.</p>
</section>
<section class="carte" id="fonctionnement">${h2("info", "Ce que vous pouvez faire", "ما يمكنك فعله")}
  <ul class="liste" data-l="fr">
    <li><b>Chercher un document</b> : la case de recherche de l'accueil comprend aussi les fautes d'orthographe (« au son ») et affiche le nombre de documents trouvés ; les catégories trient la liste.</li>
    <li><b>Remplir un modèle</b> : vous remplissez le formulaire, l'aperçu du document suit votre saisie (bouton « Voir l'aperçu »), puis « Télécharger le PDF » fabrique le PDF dans votre téléphone.</li>
    <li><b>Pass Journée sous le téléchargement</b> : sur chaque modèle, sous « Télécharger le PDF », une phrase propre au document (par exemple « Besoin d'une autre procuration aujourd'hui, ou d'un autre document ? ») mène à la page du Pass Journée (7 DT, tous les documents pendant 24 heures). Les clics vers la page du Pass sont comptés, sans savoir qui clique.</li>
    <li><b>Un Pass, 2 appareils</b> : un code du Pass Journée s'ouvre sur 2 appareils au plus ; ouvert sur trop d'appareils en peu de temps, il est bloqué 7&nbsp;jours. Pour cela, le site envoie seulement une empreinte du code et un numéro d'appareil tiré au hasard (ni nom, ni téléphone, ni e-mail).</li>
    <li><b>Les grands contrats</b> : vente de voiture, de moto, location de maison, promesse de vente d'un bien immobilier, avec toutes les étapes (légalisation, enregistrement, carte grise).</li>
    <li><b>Les étapes après la signature</b> : une rangée d'étapes numérotées en haut, puis le détail de chaque étape (légalisation, enregistrement, administration à contacter, pièces à apporter).</li>
    <li><b>Démarches expliquées</b> : explication seulement, à partir des textes officiels, sans modèle à remplir (divorce, mariage, contrat de travail…).</li>
    <li><b>Schéma « case par case »</b> : pour la traite, un dessin SPÉCIMEN explique chaque case à remplir.</li>
    <li><b>Sources citées</b> : chaque page donne ses sources officielles et sa date de vérification ; ce qui n'est pas confirmé est marqué « à vérifier ».</li>
    <li><b>Annuaires gratuits</b> : liens vers nos annuaires (avocats et notaires, comptables, prestataires de mariage) et vers le calculateur de crédit, quand c'est utile ; et vers nos sites Ma voiture (contrats de vente, procuration de conduite) et Visa Tunisie (prise en charge, voyage d'un mineur).</li>
    <li><b>Français / arabe</b> : le bouton de langue en haut de chaque page change la page et le document.</li>
    <li><b>Une adresse par langue</b> : chaque page existe en arabe à l'adresse principale (par exemple documents.clicvia.com/procuration/) et en français sous « fr/ » (documents.clicvia.com/fr/procuration/) ; le bouton de langue ouvre l'autre adresse, et le document peut toujours être fait en français, en arabe ou dans les deux langues.</li>
    <li><b>Partager</b> : le bouton rond en haut de la page envoie le lien (menu du téléphone ou WhatsApp).</li>
    <li><b>Votre avis</b> : un formulaire en bas de l'accueil ; il n'est envoyé que si vous cliquez sur « Envoyer ».</li>
    <li><b>Documents demandés</b> : un mot cherché sans résultat est compté (sans les chiffres) ; les documents les plus demandés sont ajoutés au site.</li>
    <li><b>Installer sur le téléphone</b> : le site s'installe comme une application et s'ouvre aussi sans connexion (dernière version vue).</li>
    <li><b>Vidéo de présentation</b> : courte vidéo à regarder ou à partager.</li>
    <li><b>Page introuvable, confidentialité, conditions</b> : une adresse qui n'existe pas montre notre page « Page introuvable », qui cherche d'abord la page sur nos sites et vous y emmène ; en bas de chaque page, les liens « Confidentialité » et « Conditions d'utilisation » mènent aux pages communes de nos services (clicvia.com).</li>
  </ul>
  <ul class="liste" data-l="ar">
    <li><b>البحث عن وثيقة</b>: خانة البحث في الصفحة الرئيسية تفهم أيضًا الأخطاء الإملائية («حسب النطق») وتعرض عدد الوثائق؛ والأصناف ترتّب القائمة.</li>
    <li><b>تعمير نموذج</b>: تعمّر الاستمارة، ومعاينة الوثيقة تتبع ما تكتبه (زر «معاينة الوثيقة»)، ثم «تحميل ⁨PDF⁩» يصنع الملف في هاتفك.</li>
    <li><b>باقة اليوم تحت زر التحميل</b>: في كل نموذج، تحت «تحميل ⁨PDF⁩»، جملة خاصة بالوثيقة (مثلا «تحتاج إلى توكيل آخر اليوم، أو إلى وثيقة أخرى؟») تؤدي إلى صفحة باقة اليوم (⁨7⁩ د، كل الوثائق طيلة ⁨24⁩ ساعة). تُحسب النقرات نحو صفحة الباقة دون معرفة من نقر.</li>
    <li><b>باقة واحدة، جهازان</b>: رمز باقة اليوم يُفتح على جهازين على الأكثر؛ وإذا فُتح على أجهزة كثيرة في وقت قصير يُوقف ⁨7⁩ أيام. لذلك يرسل الموقع بصمة الرمز فقط ورقم جهاز عشوائيًا (لا اسم ولا هاتف ولا بريد).</li>
    <li><b>العقود الكبرى</b>: بيع سيارة أو دراجة نارية، كراء منزل، وعد بالبيع لعقار، مع كل المراحل (التعريف بالإمضاء، التسجيل، البطاقة الرمادية).</li>
    <li><b>المراحل بعد الإمضاء</b>: صف مراحل مرقّمة في الأعلى، ثم تفاصيل كل مرحلة (التعريف بالإمضاء، التسجيل، الإدارة المعنية، الوثائق المطلوبة).</li>
    <li><b>إجراءات مشروحة</b>: شرح فقط انطلاقًا من النصوص الرسمية، دون نموذج للتعمير (الطلاق، الزواج، عقد الشغل…).</li>
    <li><b>رسم «خانة بخانة»</b>: للكمبيالة، رسم «نموذج» يشرح كل خانة.</li>
    <li><b>مصادر مذكورة</b>: كل صفحة تذكر مصادرها الرسمية وتاريخ التثبت؛ وما لم يتأكد يحمل عبارة «يُتثبت منه».</li>
    <li><b>أدلة مجانية</b>: روابط نحو أدلتنا (المحامون وعدول الإشهاد، المحاسبون، مزودو خدمات الأعراس) ونحو حاسبة القروض، عند الحاجة؛ ونحو موقعينا «مواعيد سيارتك» (عقود البيع، توكيل السياقة) و«التأشيرة من تونس» (التكفل، سفر القاصر).</li>
    <li><b>العربية / الفرنسية</b>: زر اللغة أعلى كل صفحة يغيّر الصفحة والوثيقة.</li>
    <li><b>عنوان لكل لغة</b>: لكل صفحة عنوان بالعربية هو العنوان الرئيسي (مثلا ⁨documents.clicvia.com/procuration/⁩) وعنوان بالفرنسية تحت «⁨fr/⁩» (⁨documents.clicvia.com/fr/procuration/⁩)؛ زر اللغة يفتح العنوان الآخر، ويمكن دائما صنع الوثيقة بالعربية أو بالفرنسية أو باللغتين.</li>
    <li><b>مشاركة</b>: الزر الدائري أعلى الصفحة يرسل الرابط (قائمة الهاتف أو واتساب).</li>
    <li><b>رأيك</b>: استمارة أسفل الصفحة الرئيسية، لا تُرسل إلا عند الضغط على «إرسال».</li>
    <li><b>الوثائق المطلوبة</b>: الكلمة التي لا نتيجة لها تُحسب (دون الأرقام)؛ ونضيف الوثائق الأكثر طلبًا.</li>
    <li><b>التثبيت على الهاتف</b>: يُثبَّت الموقع كتطبيق ويفتح أيضًا دون اتصال (آخر نسخة شوهدت).</li>
    <li><b>الفيديو التقديمي</b>: فيديو قصير للمشاهدة أو المشاركة.</li>
    <li><b>صفحة غير موجودة، الخصوصية، الشروط</b>: العنوان غير الموجود يعرض صفحتنا «صفحة غير موجودة» التي تبحث أولًا عن الصفحة في مواقعنا وتأخذك إليها؛ وفي أسفل كل صفحة، رابطا «الخصوصية» و«شروط الاستعمال» يؤديان إلى الصفحات المشتركة لخدماتنا (clicvia.com).</li>
  </ul>
</section>
<section class="carte" id="gratuit-pass">${h2("pdf", "Gratuit et Pass Journée", "المجاني وباقة اليوم")}
  <p data-l="fr">Les pages, les formulaires et les étapes sont <b>gratuits</b>. <b>1 document PDF est gratuit chaque jour</b> sur chaque téléphone (retélécharger le même document le même jour reste permis). Pour un autre document le même jour, le <a href="../pass/">Pass Journée</a> (payant, 7 DT) donne tous les documents pendant 24 heures : le formulaire vous donne tout de suite un <b>code de commande</b>, à écrire dans le motif du paiement D17, izi, Flouci ou Wafacash ; ce code s'ouvre dès réception du paiement, et en revenant sur la page du Pass le site l'active tout seul sur votre téléphone (ou tapez-le dans « J'ai un code »). Code oublié dans le motif : envoyez quand même la preuve sur WhatsApp, nous retrouvons votre demande. Le bouton « J'ai payé : envoyer la capture du reçu » prépare le message (prix, code, formule, nom) ; sans capture et sans paiement reçu, le Pass n'est pas ouvert. Pas de renouvellement automatique. Peu avant la fin du Pass, un bandeau vous prévient. <b>E-mail de confirmation</b> : dans la minute qui suit l'envoi du formulaire, vous recevez aussi tout cela par e-mail (code de commande, prix, paiement, bouton WhatsApp et lien de la page du Pass), dans la langue de la page.</p>
  <p data-l="ar">الصفحات والاستمارات والمراحل <b>مجانية</b>. <b>وثيقة ⁨PDF⁩ واحدة مجانية كل يوم</b> على كل هاتف (إعادة تحميل نفس الوثيقة في نفس اليوم مسموحة). ولوثيقة أخرى في نفس اليوم، <a href="../pass/">باقة اليوم</a> (بمقابل، ⁨7⁩ د) تمنح كل الوثائق طيلة ⁨24⁩ ساعة: تعطيك الاستمارة حالًا <b>رقم طلب</b> تكتبه في سبب الدفع عبر ⁨D17⁩ أو ⁨izi⁩ أو ⁨Flouci⁩ أو ⁨Wafacash⁩؛ يُفعَّل هذا الرقم بمجرد وصول الدفع، وعند عودتك إلى صفحة الباقة يفعّله الموقع وحده على هاتفك (أو اكتبه في «لدي رمز»). وإن نسيت الرمز في سبب الدفع: أرسل الوصل على واتساب وسنجد طلبك. يحضّر زر «دفعت: أرسل صورة الوصل» الرسالة (المبلغ، الرمز، الصيغة، الاسم)؛ وبدون صورة الوصل وبدون وصول الدفع لا تُفتح الباقة. دون تجديد آلي. وقبل نهاية الباقة بقليل، يُعلمك شريط بذلك. <b>بريد التأكيد</b>: خلال دقيقة من إرسال الاستمارة يصلك كل هذا أيضًا عبر البريد الإلكتروني (رقم الطلب، الثمن، الدفع، زر واتساب ورابط صفحة الباقة) بلغة الصفحة.</p>
</section>
<section class="carte">${h2("livre", "Méthode et sources officielles", "المنهجية والمصادر الرسمية")}
  <p data-l="fr">Les textes des modèles sont <b>écrits par nous</b> à partir des textes de loi et des sites officiels ; ils ne sont copiés d'aucun autre site. Chaque page cite ses sources et sa date de vérification (<span data-maj>${MAJ}</span>). <b>Mises à jour automatiques</b> : un robot vérifie chaque mois que ces sources répondent toujours. Ce site est <b>indépendant</b> : il n'a aucun lien avec l'administration.</p>
  <p data-l="ar">نصوص النماذج <b>من تحريرنا</b> انطلاقا من النصوص القانونية والمواقع الرسمية، ولم تُنقل من أي موقع آخر. كل صفحة تذكر مصادرها وتاريخ التثبت (<span data-maj>${MAJ}</span>). <b>تحيين آلي</b>: يتثبت روبوت كل شهر من أن هذه المصادر لا تزال متاحة. هذا الموقع <b>مستقل</b>: لا علاقة له بالإدارة.</p>
  <p data-l="fr">Publié par <b>Clicvia</b> (<a href="https://clicvia.com/" rel="noopener">clicvia.com</a>), qui réunit des services pratiques et gratuits pour la Tunisie. Pour nous écrire : le formulaire « Votre avis » en bas de l'accueil.</p>
  <p data-l="ar">ينشره ⁨Clicvia⁩ (<a href="https://clicvia.com/ar/" rel="noopener">clicvia.com</a>)، الذي يجمع خدمات عملية مجانية لتونس. لتكتب لنا: استمارة « رأيك » أسفل الصفحة الرئيسية.</p>
  ${sourcesHTML(Object.keys(SOURCES))}
</section>
<section class="carte averifier">${h2("alerte", "Limites", "الحدود")}
  <ul class="liste" data-l="fr"><li>Ce site <b>n'est pas officiel</b> et ne remplace pas un avocat, un notaire ou l'administration.</li><li>Les montants et délais non confirmés sont marqués <b>« à vérifier »</b>.</li><li>Les documents délivrés par l'administration (certificat de résidence, non gage…) ne sont pas des modèles : demandez-les à l'administration.</li></ul>
  <ul class="liste" data-l="ar"><li>هذا الموقع <b>ليس رسميا</b> ولا يعوض المحامي أو عدل الإشهاد أو الإدارة.</li><li>المبالغ والآجال غير المؤكدة تحمل عبارة <b>« يُتثبت منه »</b>.</li><li>الوثائق التي تسلمها الإدارة (شهادة الإقامة، عدم الرهن…) ليست نماذج: اطلبها من الإدارة.</li></ul>
</section>
<section class="carte">${h2("cadenas", "Vos données personnelles", "معطياتك الشخصية")}
  <p data-l="fr">Ce que vous écrivez dans les formulaires <b>reste dans votre téléphone</b> : le document et le PDF sont fabriqués par votre navigateur. Rien n'est envoyé, rien n'est enregistré, il n'y a pas de compte. Seuls votre choix de langue, le jour et le nom du document gratuit du jour (pour compter 1 document gratuit par jour) et, si vous en avez un, votre code de Pass Journée ou votre commande en attente (code de commande, formule et date : ni nom, ni téléphone, ni e-mail) sont gardés dans votre navigateur ; le code est vérifié dans votre téléphone. Des statistiques de visite anonymes, sans cookies (GoatCounter), comptent seulement les pages consultées, le nom des modèles transformés en PDF les mots cherchés sans résultat (sans les chiffres) les clics vers les annuaires gratuits (avocats, notaires, comptables) et vers nos autres sites et le calculateur de crédit, le nom des modèles dont le téléchargement attend un Pass Journée et les clics vers la page du Pass Journée, jamais ce que vous écrivez dans les formulaires. Seules exceptions, à votre initiative : la section « Votre avis » de l'accueil envoie votre message (et votre e-mail si vous le donnez) au créateur du site par le service Formspree, uniquement quand vous cliquez sur « Envoyer » ; la demande de Pass Journée envoie votre nom, votre téléphone et votre e-mail de la même façon, seulement pour reconnaître votre paiement et vous envoyer votre code (voir les <a href="../pass/conditions/">conditions du Pass Journée</a>). L'e-mail de confirmation part par notre service d'envoi (Resend) ; rien n'est gardé.</p>
  <p data-l="ar">ما تكتبه في الاستمارات <b>يبقى في هاتفك</b>: الوثيقة وملف ⁨PDF⁩ يصنعهما متصفحك. لا يُرسل أي شيء ولا يُحفظ، ولا يوجد حساب. فقط اختيارك للغة، ويوم واسم الوثيقة المجانية لهذا اليوم (لحساب وثيقة مجانية واحدة كل يوم)، ورمز باقة اليوم أو طلبك في الانتظار إن كان لديك (رقم الطلب والباقة والتاريخ: دون اسم ولا هاتف ولا بريد)، تُحفظ في متصفحك؛ ويتم التثبت من الرمز داخل هاتفك. إحصائيات زيارة مجهولة، بدون ملفات تعريف الارتباط (⁨GoatCounter⁩)، تحسب فقط الصفحات التي تمت زيارتها واسم النماذج التي صُنع منها ملف ⁨PDF⁩ والكلمات التي بُحث عنها دون نتيجة (بدون الأرقام) والنقرات على الأدلة المجانية (المحامون، عدول الإشهاد، المحاسبون) ونحو مواقعنا الأخرى وحاسبة القروض، واسم النماذج التي ينتظر تحميلها باقة اليوم والنقرات نحو صفحة باقة اليوم، ولا تحسب أبدًا ما تكتبه في الاستمارات. الاستثناءان الوحيدان، بمبادرة منك: قسم «رأيك» في الصفحة الرئيسية يُرسل رسالتك (وبريدك إن أعطيته) إلى صاحب الموقع عبر خدمة ⁨Formspree⁩، فقط عند الضغط على «إرسال»؛ وطلب باقة اليوم يُرسل اسمك وهاتفك وبريدك الإلكتروني بنفس الطريقة، فقط للتعرّف على دفعتك وإرسال الرمز إليك (انظر <a href="../pass/conditions/">شروط باقة اليوم</a>). بريد التأكيد يُرسل عبر خدمة الإرسال لدينا (⁨Resend⁩)؛ ولا يُحفظ شيء.</p>
</section>
<section class="carte" id="credits">${h2("info", "Crédits photos", "مصادر الصور")}
  <ul class="sources">${Object.values(CREDITS).map(c => `<li>${esc(c.titre)} — ${esc(c.auteur)}, <a href="${esc(c.licence_url || c.source)}" rel="noopener noreferrer" target="_blank">${esc(c.licence)}</a>, <a href="${esc(c.source)}" rel="noopener noreferrer" target="_blank">Wikimedia Commons</a> (${bi("recadrée et compressée", "مقصوصة ومضغوطة")})</li>`).join("")}</ul>
  <p class="note">${bi("Icônes et logo : dessins originaux de Documents Tunisie.", "الأيقونات والشعار: رسوم أصلية لموقع وثائق تونس.")}</p>
</section>
<section class="carte">${h2("bouclier", "Droits", "الحقوق")}
  <p>${bi("© 2026 Documents Tunisie — tous droits réservés. Les textes, modèles et la présentation de ce site ne peuvent être copiés sans autorisation. Les noms et marques cités appartiennent à leurs propriétaires.", "© 2026 وثائق تونس — جميع الحقوق محفوظة. لا يجوز نسخ نصوص الموقع ونماذجه وتصميمه دون ترخيص. الأسماء والعلامات المذكورة على ملك أصحابها.")}</p>
</section>
</main>
${pied}`;
    out["a-propos/index.html"] = s;
  }

  /* ---------------- Pass Journée : page pass/ (prix, avantages, paiement, code, demande) ---------------- */
  {
    let s = tete({ titre: "Pass Journée — tous les documents en PDF pendant 24 heures – باقة اليوم",
      desc: "Pass Journée de Documents Tunisie : 7 DT pour télécharger tous les modèles en PDF (français et arabe) pendant 24 heures. Sans Pass : 1 document gratuit par jour.",
      chemin: "pass/", racine: "../", scripts: ["page.js", "pass.js", "pass-commun.js", "pass-reglages.js"], jsonld: [] });
    s += corpsDebut(' data-page="pass"') + "\n";
    s += hero({ photo: "administration", racine: "../", fil: `<a href="../">${bi("Accueil", "الرئيسية")}</a>`, h1: bi("Pass Journée", "باقة اليوم"),
      intro: bi("Tous les documents en PDF pendant 24 heures, pour 7 DT. Sans Pass, 1 document PDF reste gratuit chaque jour, et les pages et les étapes restent gratuites.",
                "كل الوثائق بصيغة PDF طيلة 24 ساعة، مقابل 7 د. دون باقة، تبقى وثيقة PDF واحدة مجانية كل يوم، وتبقى الصفحات والمراحل مجانية.") });
    s += `\n<main class="wrap chevauche">
<section class="carte pass-etat" id="pass-etat" role="status" hidden></section>
<p class="petit lien-code"><a href="#code-pass-saisie">${bi("🔑 J'ai déjà un code", "🔑 لدي رمز")}</a></p>
<section class="carte abo commande-attente" id="commande-attente" hidden>
  <h2>${bi("Votre commande en attente", "طلبك في الانتظار")}</h2>
  <p class="commande-ligne" id="commande-ligne"></p>
  <p class="code-explication">${PHRASE_CODE}</p>
  <p class="commande-etat" id="commande-etat" data-etat-commande role="status" aria-live="polite"></p>
  ${dlPaiementCode}
  ${btnWa("pass-preuve-attente")}
  ${FILET}
  ${NOUVELLE("nouvelle-commande-attente")}
</section>
<p class="lien-code-haut"><a href="#code-acces">${bi("J'ai déjà un code", "لدي رمز")}</a></p>
<section class="carte abo" id="inscription" aria-labelledby="pass-titre">
  <h2 id="pass-titre">${bi("Demander mon Pass Journée", "طلب باقة اليوم")}</h2>
  <div class="prix-pass"><b>${bi("7 DT", "7 د")}</b><span>${bi("tous les documents en PDF pendant 24 heures, ouvert dès « J'ai payé »", "كل الوثائق بصيغة PDF طيلة 24 ساعة، تُفتح بمجرد «دفعت»")}</span></div>
  <form id="pass-form" action="https://formspree.io/f/mwlpakqj" method="POST" novalidate>
    <label class="abo-etiquette" for="pass-nom">${bi("Votre nom", "اسمك")}</label>
    <input type="text" id="pass-nom" name="nom" required maxlength="100" autocomplete="name">
    <label class="abo-etiquette" for="pass-tel">${bi("Téléphone WhatsApp (8 chiffres)", "هاتف واتساب (8 أرقام)")}</label>
    <input type="text" id="pass-tel" name="telephone" required inputmode="tel" maxlength="14" autocomplete="tel">
    <label class="abo-etiquette" for="pass-email">${bi("E-mail", "البريد الإلكتروني")}<span class="email-promesse" data-email-auto hidden> ${PC("promesseEmail")}</span></label>
    <input type="email" id="pass-email" name="email" required maxlength="200" autocomplete="email">
    <label class="case"><input type="checkbox" name="conditions" value="oui" required id="pass-conditions"> <span><span data-l="fr">J'accepte les <a href="conditions/">conditions du Pass Journée</a>.</span><span data-l="ar">أوافق على <a href="conditions/">شروط باقة اليوم</a>.</span></span></label>
    <input type="hidden" name="site" value="Documents Tunisie">
    <input type="hidden" name="formule" value="Pass Journée - 7 DT - 24 heures">
    <input type="hidden" name="page" value="">
    <input type="hidden" name="_subject" value="Pass Journée — Documents Tunisie">
    <input type="text" name="_gotcha" class="abo-piege" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button type="submit" class="btn-pro">${PC("boutonCommande")}</button>
    <p id="pass-status" role="status" aria-live="polite"></p>
    <p class="petit">${PC("donneesForm")}</p>
  </form>
  <p class="commande-deja" id="commande-deja" hidden>${bi("Vous avez déjà une commande en attente (en haut de cette page). Pour en faire une autre, appuyez sur « Nouvelle commande ».", "لديك طلب في الانتظار (أعلى هذه الصفحة). لطلب آخر، اضغط على «طلب جديد».")}</p>
  <div class="apres-abo derniere-etape" id="apres-pass" hidden>
    <h3>${bi("Dernière étape : payez 7 DT avec votre code de commande", "الخطوة الأخيرة: ادفع ⁨7⁩ د مع رقم طلبك")}</h3>
    <div class="code-bloc">
      <p class="code-commande" id="code-commande" dir="ltr"></p>
      <p class="code-explication">${PHRASE_CODE}</p>
    </div>
    ${dlPaiementCode}
    ${btnWa("pass-preuve-apres")}
    ${ENSUITE}
    ${FILET}
    <p class="petit">${bi("Pas de renouvellement automatique. Le Pass est valable 24 heures à partir de l'ouverture de votre code.", "لا تجديد آلي. الباقة صالحة ⁨24⁩ ساعة ابتداءً من تفعيل رمزك.")}</p>
    ${NOUVELLE("nouvelle-commande")}
  </div>
</section>
<section class="offre-pro" id="offre">
  <p class="ruban">${bi("Sans abonnement", "دون اشتراك")}</p>
  <h2>${bi("Pass Journée", "باقة اليوم")}</h2>
  <p class="prix-rappel"><b>${bi("7 DT", "7 د")}</b> ${bi("tous les documents pendant 24 heures", "كل الوثائق طيلة 24 ساعة")}</p>
  <ul class="avantages masque-si-paiement" data-l="fr">
    <li><b>Tous les modèles en PDF</b>, autant que vous voulez, pendant 24 heures</li>
    <li>En <b>français, en arabe ou les deux</b></li>
    <li><b>Ouvert tout de suite pendant 24 heures</b> dès que vous touchez « J'ai payé », puis valable 24 heures à partir de l'ouverture de votre code une fois le paiement vérifié</li>
    <li>Pas de compte ni d'application : un code de commande, qui s'ouvre tout seul sur ce téléphone</li>
    <li><strong>Pas de renouvellement automatique</strong> : après 24 heures, retour au gratuit (1 document par jour)</li>
    <li>Vos documents sont toujours fabriqués dans votre téléphone : rien n'est envoyé</li>
  </ul>
  <ul class="avantages masque-si-paiement" data-l="ar">
    <li><b>كل النماذج بصيغة ⁨PDF⁩</b>، بقدر ما تريد، طيلة ⁨24⁩ ساعة</li>
    <li><b>بالعربية أو بالفرنسية أو بالاثنتين</b></li>
    <li><b>تُفتح فورًا لمدة ⁨24⁩ ساعة</b> بمجرد الضغط على «دفعت»، ثم تبقى صالحة ⁨24⁩ ساعة ابتداءً من تفعيل رمزك بعد التثبت من الدفع</li>
    <li>دون حساب ولا تطبيق: رقم طلب يُفعَّل وحده على هذا الهاتف</li>
    <li><strong>لا تجديد آلي</strong>: بعد ⁨24⁩ ساعة تعود إلى المجاني (وثيقة واحدة كل يوم)</li>
    <li>وثائقك تُصنع دائمًا في هاتفك: لا يُرسل أي شيء</li>
  </ul>
  <details class="paiement" id="paiement"><summary class="btn-clair">${bi("Paiement", "الدفع")}</summary>
    ${dlPaiement}
    ${btnWa("pass-preuve")}
    <p class="petit">${bi("Payez avec pour motif votre code de commande (il s'affiche dès l'envoi du formulaire ci-dessus), puis envoyez la preuve par WhatsApp : votre Pass s'ouvre tout de suite sur ce téléphone pendant 24 heures, le temps de vérifier le paiement.", "ادفع مع كتابة رقم طلبك في سبب الدفع (يظهر بمجرد إرسال الاستمارة أعلاه)، ثم أرسل الإثبات عبر واتساب: تُفتح باقتك فورًا على هذا الهاتف لمدة ⁨24⁩ ساعة، ريثما نتثبّت من الدفع.")}</p>
  </details>
  <a class="btn-pro" href="#inscription">${bi("Je demande mon Pass Journée", "أطلب باقة اليوم")}</a>
  <p class="petit">${bi("Prix en dinars tunisiens. Voir les", "الأسعار بالدينار التونسي. انظر")} <a href="conditions/">${bi("conditions du Pass Journée", "شروط باقة اليوم")}</a>.</p>
</section>
<section class="carte abo code-haut" id="code-acces">
  <h2>${bi("J'ai un code", "لدي رمز")}</h2>
  ${formCode("code-pass")}
  <p class="petit">${bi("Le code est vérifié dans votre téléphone : il n'est envoyé à personne. Il reste gardé sur ce téléphone jusqu'à la fin du Pass.", "يتم التثبت من الرمز داخل هاتفك: لا يُرسل إلى أحد. ويبقى محفوظًا على هذا الهاتف إلى نهاية الباقة.")}</p>
</section>
<section class="carte comment-pass" id="comment-pass">
  <details class="comment-pli"><summary><h2>${bi("Comment ça marche ?", "كيف يعمل؟")}</h2><span class="comment-n">${bi("4 étapes", "⁦4⁩ خطوات")}</span></summary>
  <ol class="etapes" data-l="fr">
    <li>Remplissez le formulaire en haut de la page (nom, téléphone WhatsApp et e-mail) : votre <b>code de commande</b> s'affiche tout de suite.</li>
    <li>Payez 7 DT par D17, izi, Flouci ou Wafacash au 24 321 390, avec ce code pour motif du paiement, et envoyez la preuve par WhatsApp (bouton vert : le message contient déjà le code).</li>
    <li>Touchez « J'ai payé » : votre Pass Journée s'ouvre <b>tout de suite</b> sur ce téléphone pendant 24 heures, le temps de vérifier le paiement (sans paiement reçu, il se ferme ensuite).</li>
    <li>Dès que le paiement est vérifié, votre numéro de commande devient votre code d'accès : sur ce téléphone il s'active tout seul en revenant ici (ou tapez-le dans « J'ai un code », ou sur la page du document) : tous les documents se téléchargent.</li>
  </ol>
  <ol class="etapes" data-l="ar">
    <li>املأ الاستمارة أعلى الصفحة (الاسم وهاتف واتساب والبريد الإلكتروني): يظهر <b>رقم طلبك</b> حالًا.</li>
    <li>ادفع ⁨7⁩ د عبر ⁨D17⁩ أو ⁨izi⁩ أو ⁨Flouci⁩ أو ⁨Wafacash⁩ على الرقم ⁨24321390⁩ مع كتابة هذا الرقم في سبب الدفع، وأرسل الوصل عبر واتساب (الزر الأخضر: الرسالة فيها الرمز).</li>
    <li>اضغط «دفعت»: تُفتح باقة اليوم <b>فورًا</b> على هذا الهاتف لمدة ⁨24⁩ ساعة، ريثما نتثبّت من الدفع (بدون وصول الدفع تُغلق بعدها).</li>
    <li>بعد التثبت من الدفع يصبح رقم طلبك رمز دخولك: يُفعَّل وحده على هذا الهاتف عند العودة إلى هنا (أو اكتبه في «لدي رمز» أو في صفحة الوثيقة): تُحمَّل كل الوثائق.</li>
  </ol>
  </details>
</section>
<p class="avert">${bi("Sans Pass, le site reste utilisable : toutes les pages, le remplissage, l'aperçu et les étapes sont gratuits, avec 1 document PDF gratuit par jour. Les modèles sont indicatifs et ne remplacent pas un avocat.", "دون باقة، يبقى الموقع قابلا للاستعمال: كل الصفحات والتعمير والمعاينة والمراحل مجانية، مع وثيقة PDF واحدة مجانية كل يوم. النماذج استرشادية ولا تعوض المحامي.")}</p>
</main>
${pied}`;
    out["pass/index.html"] = s;
  }

  /* ---------------- conditions du Pass Journée (vendeur = « l'éditeur du site », jamais un nom de société) ---------------- */
  {
    let s = tete({ titre: "Conditions du Pass Journée — Documents Tunisie – شروط باقة اليوم",
      desc: "Conditions du Pass Journée de Documents Tunisie : prix de 7 DT, durée de 24 heures, paiement, code d'accès, pas de renouvellement automatique, données personnelles.",
      chemin: "pass/conditions/", racine: "../../", scripts: ["page.js", "pass.js"], jsonld: [] });
    s += corpsDebut(' data-page="pass-conditions"') + "\n";
    s += hero({ photo: "administration", racine: "../../", fil: `<a href="../../">${bi("Accueil", "الرئيسية")}</a> › <a href="../">${bi("Pass Journée", "باقة اليوم")}</a>`,
      h1: bi("Conditions du Pass Journée", "شروط باقة اليوم"), intro: bi("Prix, durée, paiement, code d'accès, arrêt, données personnelles.", "السعر، المدة، الدفع، رمز الدخول، الإيقاف، المعطيات الشخصية.") });
    const art = (n, tFr, tAr, fr, ar) => `  <h2>${bi(n + ". " + tFr, n + ". " + tAr)}</h2>\n  <p>${bi(fr, ar)}</p>\n`;
    s += `\n<main class="wrap chevauche">
<section class="carte conditions">
${art(1, "Le service", "الخدمة", "Le Pass Journée est vendu par l'éditeur du site « Documents Tunisie ». Pendant 24 heures, il permet de télécharger en PDF tous les modèles du site, en français, en arabe ou dans les deux langues. Sans Pass, les pages, le remplissage, l'aperçu et les étapes restent gratuits, avec 1 document PDF gratuit par jour et par téléphone.",
  "تُباع باقة اليوم من قبل ناشر موقع «وثائق تونس». وتمكّن، طيلة 24 ساعة، من تحميل كل نماذج الموقع بصيغة PDF، بالعربية أو بالفرنسية أو باللغتين. دون باقة، تبقى الصفحات والتعمير والمعاينة والمراحل مجانية، مع وثيقة PDF واحدة مجانية كل يوم وعلى كل هاتف.")}
${art(2, "Prix", "السعر", "7 DT pour 24 heures, en dinars tunisiens. Le prix affiché au moment de la demande s'applique.", "7 د مقابل 24 ساعة، بالدينار التونسي. يُطبَّق السعر المعروض عند الطلب.")}
${art(3, "Durée", "المدة", "Le Pass est valable 24 heures à partir de l'ouverture de votre code, dès réception du paiement. Le code marche quelques minutes après son ouverture (10 minutes au plus). En attendant cette vérification, le Pass s'ouvre sur votre téléphone dès que vous touchez « J'ai payé », pendant 24 heures au plus ; sans paiement reçu, il se ferme ensuite tout seul.", "الباقة صالحة 24 ساعة ابتداءً من تفعيل رمزك، بمجرد وصول الدفع. يعمل الرمز بعد دقائق من تفعيله (10 دقائق على الأكثر). وفي انتظار هذا التثبت، تُفتح الباقة على هاتفك بمجرد الضغط على «دفعت»، لمدة 24 ساعة على الأكثر؛ وبدون وصول الدفع تُغلق بعدها وحدها.")}
${art(4, "Paiement", "الدفع", "Paiement par D17, izi, Flouci ou Wafacash au 24 321 390, avec pour motif le code de commande affiché dès l'envoi du formulaire, puis preuve envoyée par WhatsApp au même numéro. Le code de commande s'ouvre dès réception du paiement. Code oublié dans le motif : envoyez quand même la preuve sur WhatsApp, nous retrouvons la demande.", "الدفع عبر D17 أو izi أو Flouci أو Wafacash على الرقم 24321390 مع كتابة رقم الطلب الذي يظهر بمجرد إرسال الاستمارة في سبب الدفع، ثم إرسال الوصل عبر واتساب على نفس الرقم. يُفعَّل رقم الطلب بمجرد وصول الدفع. وإن نسيت الرمز في سبب الدفع: أرسل الوصل على واتساب وسنجد طلبك.")}
${art(5, "Pas de renouvellement automatique", "لا تجديد آلي", "Aucun renouvellement automatique : après 24 heures, le Pass s'arrête simplement et le site revient à la version gratuite (1 document PDF par jour). Pour un nouveau Pass, il faut une nouvelle demande.", "لا يوجد أي تجديد آلي: بعد 24 ساعة تتوقف الباقة ببساطة ويعود الموقع إلى النسخة المجانية (وثيقة PDF واحدة كل يوم). لباقة جديدة يجب تقديم طلب جديد.")}
${art(6, "Arrêt et remboursement", "الإيقاف والاسترجاع", "Aucune période payée n'est remboursée. Si votre code ne marche pas, écrivez-nous sur WhatsApp : nous vérifions et corrigeons.", "لا تُسترجع أي مدة مدفوعة. إذا لم يعمل رمزك، راسلنا عبر واتساب: نتثبت ونصلح.")}
${art(7, "Code d'accès", "رمز الدخول", "Le code d'accès (votre code de commande) est personnel : ne le publiez pas. Il est vérifié dans le téléphone et gardé sur l'appareil où il a été tapé ou ouvert. Un code publié ou revendu peut être désactivé.", "رمز الدخول شخصي: لا تنشره. يتم التثبت منه داخل الهاتف ويبقى محفوظًا على الجهاز الذي كُتب فيه. ويمكن تعطيل رمز منشور أو مُعاد بيعه.")}
${art(8, "Limites", "الحدود", "Les modèles sont indicatifs : ils ne remplacent pas un avocat, un notaire ou l'administration, et le Pass ne garantit pas qu'un document sera accepté. Le site n'est pas officiel. Relisez chaque document avant de le signer.", "النماذج استرشادية: لا تعوض المحامي أو عدل الإشهاد أو الإدارة، والباقة لا تضمن قبول أي وثيقة. الموقع غير رسمي. أعد قراءة كل وثيقة قبل إمضائها.")}
${art(9, "Données personnelles", "المعطيات الشخصية", "Nous gardons seulement : nom, téléphone, e-mail, dates du Pass et code d'accès, dans un espace privé. Ces données servent uniquement à reconnaître votre paiement et à vous envoyer le code, ne sont jamais publiées ni vendues, et sont supprimées sur simple demande (WhatsApp). Sur le site public, il n'y a que l'empreinte non réversible du code et son heure de fin. Le formulaire passe par le service Formspree ; l'e-mail de confirmation part par notre service d'envoi (Resend), qui ne garde rien. Ce que vous écrivez dans les modèles n'est jamais envoyé. Ce traitement a reçu l'accord de l'INPDP (Instance nationale de protection des données personnelles).",
  "نحتفظ فقط بـ: الاسم، الهاتف، البريد الإلكتروني، تواريخ الباقة ورمز الدخول، في فضاء خاص. تُستعمل هذه المعطيات فقط للتعرّف على دفعتك وإرسال الرمز إليك، ولا تُنشر ولا تُباع أبدًا، وتُحذف بمجرد الطلب (واتساب). وعلى الموقع العمومي لا يوجد إلا بصمة غير قابلة للعكس للرمز وساعة نهايته. تمر الاستمارة عبر خدمة Formspree، ويُرسل بريد التأكيد عبر خدمة الإرسال لدينا (Resend) التي لا تحفظ شيئًا. ما تكتبه في النماذج لا يُرسل أبدًا. وقد تحصّلت هذه المعالجة على موافقة الهيئة الوطنية لحماية المعطيات الشخصية.")}
${art(10, "Contact", "الاتصال", "WhatsApp : 24 321 390.", "واتساب: 24 321 390.")}
  <p><a class="btn-pro" href="../#inscription">${bi("Retour au Pass Journée", "العودة إلى باقة اليوم")}</a></p>
</section>
</main>
${pied}`;
    out["pass/conditions/index.html"] = s;
  }

  /* ---------------- une adresse par langue (21/11/2026, tools/langues.mjs) ----------------
     chaque page bilingue devient <chemin> (ARABE seul, langue principale : décision d'Ahmed du 21/11/2026, « les Tunisiens lisent
     l'arabe ») + fr/<chemin> (français seul) ; ar/<chemin> (adresses arabes du matin du 21/11) = renvoi vers <chemin>.
     Ne jamais modifier fr/ ni ar/ à la main. */
  const miroir = new Set(Object.keys(out).filter(f => f.endsWith("index.html")).map(f => f.replace(/index\.html$/, "")));
  for (const f of Object.keys(out).filter(f => f.endsWith("index.html"))) {
    const { ar, fr } = versions(out[f], f, miroir);
    out[f] = ar; out["fr/" + f] = fr; out["ar/" + f] = renvoi(f);
  }

  /* ---------------- plan du site ---------------- */
  const pages_ = ["", ...DOCS.map(d => d.slug + "/"), ...CONTRATS.map(d => d.slug + "/"), ...GUIDES.map(d => d.slug + "/"), "a-propos/", "pass/"];
  const urls = [...pages_.flatMap(u => [u, "fr/" + u]), "video/"];   // arabe (racine) + français (fr/) ; ar/ = renvois, hors du plan ; video/ : une seule adresse (?lang=)
  // date de chaque adresse = dernier VRAI changement de sa page (25/11/2026, plan Google B.2 ; tools/lastmod.mjs, mémoire donnees/lastmod.json),
  // jamais la même date pour tout ; contenu pas encore en mémoire = date du jour (la mémoire est mise à jour quand les pages sont écrites)
  const memoire = lireMemoire(root), auj = new Date().toISOString().slice(0, 10);
  const contenuDe = f => out[f] ?? (existsSync(join(root, f)) ? readFileSync(join(root, f), "utf8") : null);
  // BING.FR (10/12/2026) : chaque adresse du plan cite ses deux langues (xhtml:link ar / fr / x-default = arabe), comme le <head>
  const alternes = u => { if (u === "video/") return ""; const c = u.replace(/^fr\//, "");
    return `\n    <xhtml:link rel="alternate" hreflang="ar" href="${URL}${c}"/><xhtml:link rel="alternate" hreflang="fr" href="${URL}fr/${c}"/><xhtml:link rel="alternate" hreflang="x-default" href="${URL}${c}"/>\n  `; };
  out["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => `  <url><loc>${URL}${u}</loc><lastmod>${dateConnue(memoire, u + "index.html", contenuDe(u + "index.html")) || auj}</lastmod>${alternes(u)}</url>`).join("\n")}
</urlset>
`;
  return out;
}

// lancé directement : écrit les fichiers
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const p = pages(root);
  for (const [f, s] of Object.entries(p)) { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), s); }
  // pages vidéo (video/) tirées de la page À propos : mêmes en-tête, pied, CSP et ?v= (tools/page_video.mjs)
  (await import("./page_video.mjs")).pagesVideo(root);
  // la page vidéo est tirée de a-propos/ (arabe à langue fixe) : elle garde UNE adresse, sa langue vient de ?lang= (défaut : arabe)
  { const f = join(root, "video/index.html"), h = readFileSync(f, "utf8").replace(/ data-langue-fixe="(fr|ar)" data-autre-langue="[^"]*"/, "");
    writeFileSync(f, h); }
  // plan du site : mémoire des dates mise à jour d'après les pages écrites, puis plan refait avec ces dates (25/11/2026, B.2)
  const adresses = [...p["sitemap.xml"].matchAll(/<loc>https:\/\/[^/]+\/([^<]*)<\/loc>/g)].map(m => m[1] + "index.html");
  majMemoire(root, Object.fromEntries(adresses.map(f => [f, readFileSync(join(root, f), "utf8")])), new Date().toISOString().slice(0, 10));
  writeFileSync(join(root, "sitemap.xml"), pages(root)["sitemap.xml"]);
  console.log(Object.keys(p).length + " fichiers écrits");
}
