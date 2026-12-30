// UNE ADRESSE PAR LANGUE (21/11/2026, règle commune § 8 point 9 ; méthode de robot/langues.py d'Alerte Concours et de
// tools/construire.py de Code de la route).
// Avant : chaque page contenait tout le texte en français ET en arabe (spans data-l, l'autre langue cachée par le style),
// sous lang="fr" ; Google voyait une page « française » à moitié arabe (« hreflang : aucun » au contrôle commun).
// DÉCISION D'AHMED (21/11/2026, « les Tunisiens lisent l'arabe ») : l'ARABE est la langue principale, à l'adresse principale.
// À partir de la page bilingue fabriquée par tools/generer.mjs :
//   - <chemin> (arabe) : sans les textes français, lang="ar" dir="rtl", titre (H1 arabe + nom du site) et description
//     (1er paragraphe arabe) en arabe ;
//   - fr/<chemin> (français) : sans les textes arabes, fichiers (style, scripts, images, données) pris à la racine, pages
//     restant dans fr/ ;
//   - les deux pages se citent (hreflang ar / fr / x-default = arabe) et ont chacune leur canonical ;
//   - ar/<chemin> (adresses arabes du matin du 21/11/2026) : petite page de renvoi vers <chemin> (noindex, canonical, meta refresh) ;
//   - data-langue-fixe : la langue est celle de l'adresse ; le bouton de langue mène à l'autre adresse (assets/page.js).
// NE JAMAIS MODIFIER fr/ NI ar/ À LA MAIN : tout est refait par node tools/generer.mjs.
export const URL_SITE = "https://documents.clicvia.com/";
export const NOM_AR = "وثائق تونس";
const ARABE = /[؀-ۿ]/;
const BALISE = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?)(\/?)>/gs;
const VIDES = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const desc_ = s => String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");

export function titreSeo(t, maxi = 70, suffixe = "") {
  t = String(t).replace(/\s+/g, " ").trim();
  const place = maxi - suffixe.length;
  if (t.length <= place) return t + suffixe;
  for (const sep of [" : ", " — ", " (", " – ", "، ", ", ", ": "]) { const i = t.lastIndexOf(sep, place); if (i >= 25) return t.slice(0, i).replace(/[\s,;:—(،-]+$/, "") + suffixe; }
  return t.slice(0, place - 1).replace(/\s+\S*$/, "").replace(/[\s,;:—(،-]+$/, "") + "…" + suffixe;
}
export function descSeo(d, maxi = 165) {
  d = String(d).replace(/\s+/g, " ").trim();
  if (d.length <= maxi) return d;
  const c = d.slice(0, maxi), i = Math.max(c.lastIndexOf(". "), c.lastIndexOf("؟ "), c.lastIndexOf("! "));
  return i >= 60 ? c.slice(0, i + 1).trim() : c.slice(0, maxi - 1).replace(/\s+\S*$/, "").replace(/[\s,;:—(،-]+$/, "") + "…";
}

/** Enlève chaque élément data-l="<autre>" (et tout ce qu'il contient). Les scripts et styles ne sont jamais lus. */
export function retirerLangue(page, autre) {
  const sortie = []; let i = 0, saut = 0;
  const cible = `data-l="${autre}"`;
  BALISE.lastIndex = 0;
  for (let m; (m = BALISE.exec(page));) {
    if (m.index < Math.max(i, saut)) continue;
    const ferme = m[1], nom = m[2].toLowerCase(), attrs = m[3];
    if ((nom === "script" || nom === "style") && !ferme) { const f = page.indexOf("</" + nom, m.index + m[0].length); saut = f < 0 ? page.length : f; continue; }
    if (ferme || !attrs.includes(cible)) continue;
    sortie.push(page.slice(i, m.index));
    let j;
    if (VIDES.has(nom) || m[4]) j = m.index + m[0].length;
    else {
      let prof = 1; j = page.length;
      const re = new RegExp(BALISE.source, "gs"); re.lastIndex = m.index + m[0].length;
      for (let n; (n = re.exec(page));) {
        if (n[2].toLowerCase() !== nom || n[4]) continue;
        prof += n[1] ? -1 : 1;
        if (prof === 0) { j = n.index + n[0].length; break; }
      }
    }
    i = j;
    // les éléments retirés sont presque toujours des jumeaux collés (<span fr><span ar>) : on n'ajoute rien à leur place
    BALISE.lastIndex = j;
  }
  sortie.push(page.slice(i));
  return sortie.join("");
}

const texte = f => desc_(f.replace(/<[^>]+>/g, " ")).replace(/[⁦-⁩]/g, "").replace(/\s+/g, " ").trim();

/** Titre (H1) et description (1er paragraphe arabe d'au moins 40 caractères après le H1) d'une page bilingue. */
export function textesArabes(page) {
  const h1 = page.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
  const titre = h1 && h1[1].includes('data-l="ar"') ? texte(retirerLangue(h1[1], "fr")) : "";
  let desc = "";
  const debut = h1 ? h1.index + h1[0].length : 0;
  for (const m of page.slice(debut).matchAll(/<(p|span|div|li)\b[^>]*data-l="ar"[^>]*>([\s\S]*?)<\/\1>/g)) {
    const t = texte(m[2]);
    if (t.length >= 40 && !/clicvia\.com/.test(t)) { desc = t; break; }
  }
  if (desc && desc.length < 50 && titre) desc = titre + " — " + desc;
  return { titre, desc };
}

function resoudre(chemin, rel) {
  const parts = chemin.split("/").slice(0, -1).filter(Boolean);
  for (const x of rel.split("/")) { if (x === "" || x === ".") continue; if (x === "..") parts.pop(); else parts.push(x); }
  return parts.join("/") + (parts.length && (rel.endsWith("/") || ["", ".", ".."].includes(rel)) ? "/" : "");
}

/** Adresse relative vue depuis fr/<chemin> : une page qui existe dans les deux langues reste dans fr/, tout le reste est pris à la racine. */
function unNiveau(url, chemin, miroir) {
  if (!url || /^([a-z][a-z0-9+.-]*:|\/\/|\/|#|\?)/i.test(url)) return url;
  const p = url.split("#")[0].split("?")[0];
  if ((p === "" || p.endsWith("/") || p === "." || p === "..") && miroir.has(resoudre(chemin, p))) return url;
  return "../" + url;
}

function jsonLd(page, L, chemin, titreAr) {
  return page.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>\n?/g, (tout, corps) => {
    const j = JSON.parse(corps);
    if (j["@type"] === "FAQPage") {
      j.mainEntity = j.mainEntity.filter(q => ARABE.test(q.name) === (L === "ar"));
      if (!j.mainEntity.length) return "";
      j.inLanguage = L;
    } else if (j["@type"] === "WebSite") {
      j.inLanguage = L;
      if (L === "ar") j.name = NOM_AR; else j.url = URL_SITE + "fr/";
    } else if (j["@type"] === "BreadcrumbList") {
      j.itemListElement = j.itemListElement.map((x, i, a) => L === "ar"
        ? { ...x, name: i === 0 ? NOM_AR : i === a.length - 1 && titreAr ? titreAr : x.name }
        : { ...x, item: String(x.item).replace(URL_SITE, URL_SITE + "fr/") });
    }
    return `<script type="application/ld+json">${JSON.stringify(j)}</script>\n`;
  });
}

// BING.FR (10/12/2026) : Bing lit d'abord <meta http-equiv="content-language"> et <html lang> (hreflang n'est pour lui qu'un indice faible)
const teteLangues = (chemin, L) => `<meta http-equiv="content-language" content="${L}">\n<link rel="alternate" hreflang="ar" href="${URL_SITE}${chemin}">\n<link rel="alternate" hreflang="fr" href="${URL_SITE}fr/${chemin}">\n<link rel="alternate" hreflang="x-default" href="${URL_SITE}${chemin}">`;

/** BING.FR (10/12/2026) : lien VISIBLE et lisible sans script vers la même page dans l'autre langue (avant, seul le bouton de langue,
 *  fabriqué par page.js, y menait : pour Bing les pages fr/ n'avaient aucun lien et la page arabe sortait pour les recherches françaises).
 *  Texte écrit dans la langue de la page (§ 73). */
function lienAutreLangue(page, fichier, L, vers) {
  if (!page.includes('<footer id="pied" class="ds-pied">')) throw new Error(`${fichier} : <footer id="pied" class="ds-pied"> attendu (lien vers l'autre langue)`);
  const [hl, txt] = L === "ar" ? ["fr", "هذه الصفحة بالفرنسية"] : ["ar", "Cette page en arabe"];
  return page.replace('<footer id="pied" class="ds-pied">', `<p class="autre-langue wrap"><a href="${vers || "./"}" hreflang="${hl}" rel="alternate">${txt}</a></p>\n<footer id="pied" class="ds-pied">`);
}

/** Titre français ≤ 60 caractères : d'abord les morceaux superflus, puis une coupe propre (jamais « … » au milieu si évitable). */
export function titreFr(t, maxi = 60) {
  t = String(t).replace(/\s+/g, " ").trim();
  const etapes = [
    s => s.replace(/\s*\((?:PDF, )?français et arabe\)/, ""),
    s => s.replace(/\s+[–—]\s+guide gratuit, français et arabe$/, " : guide gratuit"),
    s => s.replace(/ : guide gratuit$/, ""),
    s => s.replace(/ \(légalisation, enregistrement\)$/, ""),
    s => s.replace(/^Modèle gratuit (d(?:e |'|u |es ))/, "Modèle $1"),
    s => s.replace(/\s+\(([^()]*)\)(?= en Tunisie$)/, ""),
    s => s.replace(/ \(Tunisie\)$/, ""),
    s => s.replace(/ en Tunisie$/, ""),
    s => s.replace(/ pendant (\d+) heures\b/, " ($1 h)"),
    s => s.replace(/^Modèle de (\p{L})/u, (_, c) => c.toUpperCase()),
  ];
  for (const e of etapes) { if (t.length <= maxi) break; t = e(t); }
  return titreSeo(t, maxi);
}

/** § 73 (28/11/2026) : un texte CACHÉ (alt, aria-label, title, placeholder) s'écrit en français dans le générateur, suivi de sa
 *  traduction `data-ar-<attribut>="…"`. Page arabe : la valeur arabe remplace la française ; les deux pages : data-ar-… retiré. */
const ATTR_AR = /\sdata-ar-(alt|aria-label|title|placeholder)="([^"]*)"/g;
export function attributsLangue(page, lang) {
  return page.replace(/<[a-zA-Z][^<>]*>/g, b => {
    const trad = [...b.matchAll(ATTR_AR)];
    if (!trad.length) return b;
    b = b.replace(ATTR_AR, "");
    if (lang === "ar") for (const [, nom, val] of trad) {
      const re = new RegExp(`(\\s${nom})="[^"]*"`);
      if (!re.test(b)) throw new Error(`data-ar-${nom} sans attribut ${nom} : ${b.slice(0, 80)}`);
      b = b.replace(re, (_, a) => `${a}="${val}"`);
    }
    return b;
  });
}

/** fichier = « pass/index.html » ; miroir = dossiers des pages qui existent dans les deux langues ("" = accueil).
 *  Renvoie { ar, fr } : la page arabe seule (adresse principale) et la page française seule (fr/). */
export function versions(page, fichier, miroir) {
  const chemin = fichier.replace(/index\.html$/, "");
  const prof = chemin.split("/").filter(Boolean).length;
  const m = page.match(/<html translate="no" lang="fr" dir="ltr" data-racine="([^"]*)" class="ds">/);
  if (!m) throw new Error(`${fichier} : balise <html translate="no" lang="fr" dir="ltr" data-racine> attendue`);
  const racine = m[1];
  // § 104 (30/12/2026) : une page sans paragraphe sous le titre donne sa description arabe dans <meta name="description-ar"> (retirée des deux versions)
  const dm = page.match(/<meta name="description-ar" content="([^"]*)">\n?/);
  if (dm) page = page.replace(dm[0], "");
  const ta = textesArabes(page), titreAr0 = ta.titre, descAr0 = dm ? dm[1] : ta.desc;
  const titreAr = titreAr0 || NOM_AR, descAr = descSeo(descAr0 || titreAr);
  const vers_fr = "../".repeat(prof) + "fr/" + chemin, vers_ar = "../".repeat(prof + 1) + chemin;

  /* ---- arabe (adresse principale) ---- */
  let ar = attributsLangue(retirerLangue(page, "fr"), "ar");
  ar = ar.replace(m[0], `<html translate="no" lang="ar" dir="rtl" data-racine="${racine}" data-langue-fixe="ar" data-autre-langue="${vers_fr}" class="ds">`);
  // clicvia-ds (§ 91, lot 3) : la page arabe précharge la police arabe commune (Noto Kufi Arabic), pas Figtree
  ar = ar.replace("assets/clicvia-ds/fonts/figtree-latin.woff2", "assets/clicvia-ds/fonts/noto-kufi-arabic.woff2");
  ar = ar.replace('<link rel="canonical"', teteLangues(chemin, "ar") + '\n<link rel="canonical"');
  ar = lienAutreLangue(ar, fichier, "ar", vers_fr);
  ar = ar.replace('<meta property="og:locale" content="fr_FR"><meta property="og:locale:alternate" content="ar_AR">',
    '<meta property="og:locale" content="ar_AR"><meta property="og:locale:alternate" content="fr_FR">');
  const t = titreSeo(titreAr, 70, titreAr === NOM_AR ? "" : " | " + NOM_AR);
  const descAr155 = descSeo(descAr, 155);
  ar = ar.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(t)}</title>`);
  ar = ar.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(t)}">`);
  ar = ar.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(descAr155)}">`);
  ar = ar.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(descAr155)}">`);
  ar = ar.replace('<meta property="og:site_name" content="Documents Tunisie">', `<meta property="og:site_name" content="${NOM_AR}">`);
  ar = ar.replace('<meta name="apple-mobile-web-app-title" content="Documents TN">', `<meta name="apple-mobile-web-app-title" content="${NOM_AR}">`);
  ar = jsonLd(ar, "ar", chemin, titreAr);

  /* ---- français (fr/) ---- */
  let fr = attributsLangue(retirerLangue(page, "ar"), "fr");
  fr = fr.replace(/\b(href|src|srcset|action|poster)="([^"]*)"/g, (_, nom, val) => `${nom}="${nom === "srcset"
    ? val.split(",").map(s => s.trim()).filter(Boolean).map(s => [unNiveau(s.split(/\s+/)[0], chemin, miroir), ...s.split(/\s+/).slice(1)].join(" ")).join(", ")
    : unNiveau(val, chemin, miroir)}"`);
  fr = fr.replace(m[0], `<html translate="no" lang="fr" dir="ltr" data-racine="../${racine}" data-site="${racine}" data-langue-fixe="fr" data-autre-langue="${vers_ar}" class="ds">`);
  const urlFr = URL_SITE + "fr/" + chemin;
  fr = fr.replace(/<link rel="canonical" href="[^"]*">/, teteLangues(chemin, "fr") + `\n<link rel="canonical" href="${urlFr}">`);
  fr = lienAutreLangue(fr, fichier, "fr", vers_ar);
  fr = fr.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${urlFr}">`);
  // titre et description : jamais de morceau arabe sur la page française (« … – نماذج وثائق تونسية »)
  // BING.FR (10/12/2026) : titre ≤ 60 et description ≤ 155 (au-delà, Bing coupe ou réécrit, et montrait la page arabe pour une recherche française)
  fr = fr.replace(/<title>([\s\S]*?)<\/title>/, (_, t) => `<title>${esc(titreFr(desc_(t.replace(/\s+[–—|]\s+[^–—|]*[؀-ۿ][^–—|]*$/, ""))))}</title>`);
  fr = fr.replace(/(<meta property="og:title" content=")([^"]*)(")/, (_, a, t, b) => a + esc(titreFr(desc_(t.replace(/\s+[–—|]\s+[^–—|]*[؀-ۿ][^–—|]*$/, "")))) + b);
  fr = fr.replace(/(<meta (?:name="description"|property="og:description") content=")([^"]*)(")/g, (_, a, d, b) => a + esc(descSeo(desc_(d.replace(/…+/g, "…")), 155)) + b);
  fr = jsonLd(fr, "fr", chemin);
  return { ar, fr };
}

/** ar/<chemin> : adresses arabes publiées le matin du 21/11/2026, avant que l'arabe passe à l'adresse principale.
 *  Petite page de renvoi (pas de script : la CSP l'interdirait) vers <chemin>, hors du plan du site, jamais indexée. */
export function renvoi(fichier) {
  const chemin = fichier.replace(/index\.html$/, "");
  const vers = "../".repeat(chemin.split("/").filter(Boolean).length + 1) + chemin || "./";
  return `<!doctype html>
<html translate="no" lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>${NOM_AR}</title>
<link rel="canonical" href="${URL_SITE}${chemin}">
<meta http-equiv="refresh" content="0; url=${vers}">
</head>
<body>
<p><a href="${vers}">${NOM_AR} — انقر هنا إن لم يتم تحويلك</a></p>
</body>
</html>
`;
}
