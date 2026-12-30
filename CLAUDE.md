# Mémoire du projet — Documents Tunisie

## EN TOUT PREMIER (24/11/2026, problème vu par Ahmed)
- La mémoire générale, les « update workflow » et le journal de TOUS les sites sont dans le dépôt PRIVÉ **`Ah6259/projets-ahmed`**
  (le dépôt général), PAS ici. Une session ouverte sur ce seul dépôt ne voit donc pas le dernier travail d'Ahmed (le 24/11, une session
  a répondu « dernier update workflow : 22/11 » alors qu'il y en avait deux le jour même dans projets-ahmed).
- **Au début de CHAQUE session, avant de répondre quoi que ce soit** : si `../projets-ahmed` n'existe pas, le brancher
  (`add_repo` Ah6259/projets-ahmed, puis `git clone --depth 30 https://github.com/Ah6259/projets-ahmed ../projets-ahmed`) ; sinon `git pull` ;
  puis `python3 "debut de session.py" documents` dans `../projets-ahmed` et en résumer le résultat à Ahmed.
- « Dernier workflow / dernière mise à jour » = regarder `git log` de projets-ahmed ET de ce dépôt (toutes branches), jamais un seul.

Fichier lu automatiquement par Claude Code au début de chaque session dans ce dossier.
**Dépôt PUBLIC : rien de personnel ni de secret ici, et jamais le nom d'un site concurrent.**
À tenir à jour à chaque modification importante (avec README et GUIDE).

## Qui et comment travailler
- Propriétaire : Ahmed (compte GitHub `Ah6259`), débutant. Expliquer simplement, **en français**.
- **Demander l'accord d'Ahmed avant de modifier le site** (sauf s'il dit « fais »). **Demander avant d'installer un logiciel.**
- Appliquer les **règles communes à tous ses sites** et la **consigne sécurité commune** (fichiers du dossier parent des projets).
- L'étude privée (concurrents, popularité, 55 documents) est hors de ce dépôt : `..\etude et plan.md`.
  Les preuves des conditions d'utilisation et des licences photos : `..\preuves conditions d'utilisation\` (jamais publiées).

## Le site
- Adresse prévue : https://ah6259.github.io/documents-tunisie/ — dépôt `Ah6259/documents-tunisie` (GitHub Pages, main).
- Couleur principale bordeaux `#8C2B3A`. Français + arabe (bouton, ou `?lang=ar`). Mobile d'abord.
- **Le PDF ne porte AUCUNE mention du site** (décision d'Ahmed 05/10/2026 : c'est le document de la personne, on aide seulement à l'écrire ; l'avertissement « modèle indicatif / relisez » reste sur la page web). Test + sabotage le vérifient.
- 25 modèles à remplir (PDF par l'impression du navigateur, **rien n'est envoyé**), dont **4 grands contrats** (07/10/2026, demande
  d'Ahmed : vente voiture, vente moto, location maison, bail commercial ; `grand: true`, rédigés d'après le COC et la loi n° 77-37,
  aucun texte copié). **Décision d'Ahmed (07/10/2026) : plus de règle « modèle seulement après relecture par un avocat »** ; pas de
  mention « modèle indicatif » ajoutée. `CONTRATS` (étapes seulement) est vide.
  + 5 « démarches expliquées » (`GUIDES`, explication seulement, jamais de modèle, 05/10/2026) : divorce, mariage,
  contrat de travail CDI/CDD (loi n° 2025-9), CIVP/Karama/Service civil (décret n° 2019-542, ANETI), prêt d'honneur (06/10/2026), traite / lettre de change (07/10/2026 : remplir, accepter, endosser, échéance, protêt, pièges avant de signer ; pas de modèle, formulaire imprimé des banques).
- Données : `assets/documents.js`. Pages fabriquées par `node tools/generer.mjs` (ne pas éditer les HTML à la main).
- Date unique « vérifié le » : `MAJ` dans `assets/page.js`. Ne la changer qu'après une vraie relecture des sources.
- Ce qui n'est pas confirmé par un texte officiel va dans `averifier` (affiché « À vérifier »), jamais inventé.
- Sources citées : **officielles seulement** (`SOURCES` dans documents.js), liens en `rel="noopener noreferrer"`.
- Photos : Wikimedia Commons, licence libre vérifiée, crédit sur chaque bandeau + page À propos, ≤ 150 Ko,
  pas de visage, pas d'emblème de l'État. Preuves dans `..\preuves conditions d'utilisation\<date>\photos\`.
- Image d'aperçu : `assets/og-image-v3.jpg` (modèle `tools/og.html`, logo plume du 05/10/2026). Si on la change : **nouveau nom de fichier**.
  Toujours en **JPEG < 250 Ko** (sinon WhatsApp n'affiche qu'une petite vignette ; le test le vérifie). Les anciens `og-image-v1.png` et `og-image-v2.jpg` ne sont plus utilisés.

## Sécurité (consigne commune du 05/10/2026)
- `robots.txt` : moteurs de recherche autorisés, robots d'IA et aspirateurs interdits ; `<meta name="robots" content="noai, noimageai">`.
- Statistiques **GoatCounter** (anonymes, sans cookies, 05/10/2026) sur toutes les pages : compteur partagé
  `https://prix-eaux-tunisie.goatcounter.com` (constante `COMPTEUR` dans generer.mjs ; pages séparées par chemin). Mentionné dans À propos.
  Événement `pdf-<slug>` envoyé au clic sur « Télécharger le PDF » (modele.js) : seulement le nom du modèle, jamais le contenu → classement des documents les plus demandés (onglet Events / chemins pdf-… dans GoatCounter).
- Installation sur le téléphone : `manifest.webmanifest` avec `"id": "/documents-tunisie/"` (UNIQUE : tous les sites d'Ahmed
  partagent l'origine ah6259.github.io ; sans id, Chrome disait « déjà installée »), icônes `assets/icons/` (192, 512, maskable,
  apple-touch-icon 180) tirées de `assets/logo.svg`. Liens dans le gabarit ; vérifié par le test.
- **Service worker** (05/10/2026, installation complète Chrome/Android + iPhone) : `sw.js` à la racine, portée `/documents-tunisie/`,
  enregistré à la fin de `assets/page.js` (https seulement, try/catch). **Réseau d'abord** pour les pages HTML et les données (le cache ne sert
  que hors connexion ; sinon page « Hors connexion » FR+AR) ; CSS/JS/images avec `?v=` : cache puis mise à jour en arrière-plan.
  Jamais en cache : non-GET, autres origines, autres sites d'Ahmed. Caches `documents-tunisie-<CACHE_VERSION>` (on ne supprime QUE les nôtres).
  Vieille version bloquée sur un téléphone → changer `CACHE_VERSION`. Meta iPhone (`apple-mobile-web-app-capable`, `-title`
  « Documents TN ») dans le gabarit generer.mjs. Test : `node tools/test_sw.mjs` (faux navigateur ; accepte un dossier en argument).
- CSP en balise meta (scripts du site + gc.zgo.at, polices Google ; envoi au compteur GoatCounter) : **aucun script en ligne, aucun `style="…"`, aucun `onclick`**.
- Anti-copie légère (page.js + `.protege`) : modèles et étapes non sélectionnables, source ajoutée au texte copié ;
  les champs du formulaire restent libres. Anti-cadre (iframe d'un autre site).

## Votre avis (05/10/2026, règle d'Ahmed : sur chacun de ses sites)
- Section `#avis` en bas de l'accueil (constante `AVIS` dans generer.mjs : carte FR + AR, note 😀🙂😐🙁 facultative, message
  obligatoire ≤ 1000 caractères, e-mail facultatif), lien « Votre avis » dans le pied de page (`page.js`).
- `assets/avis.js` (fichier externe, chargé seulement sur l'accueil, compté dans le `?v=`) envoie par `fetch` à
  `https://formspree.io/f/mwlpakqj` (Accept JSON) **seulement au clic**, avec les champs cachés `site` = « Documents Tunisie »,
  `page`, `_subject` et le piège `_gotcha`. CSP (`FORMSPREE` dans generer.mjs) : `connect-src` + `form-action`. Champs
  sélectionnables malgré l'anti-copie ; le service worker laisse passer formspree.io ; mentionné dans À propos (« Vos données »).
- Formspree gratuit = 50 envois/mois pour TOUS les sites (même formulaire). Test : `node tools/test_avis.mjs` (accepte un dossier).

## Tests (obligatoires avant toute publication)
- `node tools/generer.mjs` puis `node tools/test_site.mjs` (≈ 2660 vérifications) → **TOUT PASSE**.
- `node tools/sabotage.mjs` : sabotages (83 au 25/11/2026), tous doivent être attrapés. `node tools/test_robot.mjs` : pannes du robot.
- **Pas de faux boutons** (Ahmed, 06/10/2026) : badges « Gratuit / Données / Français et arabe » de l'accueil supprimés (cartes avec icône qui ne menaient nulle part) ; « Gratuit, sans inscription, rien n'est envoyé » est dans l'intro. Test sur toutes les pages + sabotage : aucune carte avec icône sans lien.
- CSS : `[hidden]{display:none!important}` obligatoire (sinon un `display:flex/grid` rend visibles les éléments cachés par le JS : recherche, « aucun résultat ») ; test + sabotage (06/10/2026).
- `node tools/test_sw.mjs` : service worker (réseau d'abord, exclusions, meta iPhone).
- `node tools/test_avis.mjs` : Votre avis (section, lien du pied de page sur toutes les pages, CSP, envoi simulé, refus si vide).
- Captures : serveur `python -m http.server 8931 --bind 127.0.0.1` dans `site/`, puis `sh tools/captures.sh`.
- jsdom : `npm install --no-save --no-package-lock jsdom` (une fois par PC).

## Robots
- `surveillance.yml` (1er du mois, TZ Africa/Tunis, groupe `robot`) : sources officielles + battement de cœur ; issue si panne.
- `tests.yml` : à chaque push.

## Reste à faire / idées
- Bail commercial : modèle seulement si Ahmed le demande (règles particulières, loi n° 77-37).
- Autres pages « explication seulement » (`GUIDES`, encart « Explication seulement », section « Démarches expliquées » de l'accueil) : certificat de résidence, non gage, TEJ… Autres documents de l'étude (55).

## Mise à jour du 05/10/2026 (soir)
- **Icône (famille commune des 5 sites)** : un seul symbole en aplats 2-3 tons, accent doré `#F2B33D`, sans texte ni brillance (règle d'Ahmed : jamais d'effet « image IA » ni de clip-art). Ce site : **plume de stylo**. Source = `assets/logo.svg` ; PNG 192/512 = dessin arrondi, maskable 512 et iPhone 180 = même dessin sur carré plein, symbole à 78 %. Générateur (hors dépôt) : `_claude code project/icones des sites - generateur.py`. Changer l'icône → renouveler `CACHE_VERSION` de `sw.js`.
- **« Gratuit » mis en avant** (titres Google, descriptions, aperçus de partage, manifeste), seulement là où c'est vrai. Partie payante (Pass Journée) en ligne depuis le 06/10/2026 : voir plus bas.
- **Aperçus WhatsApp** : tous les sites sont réglés pareil (1200 × 630, JPEG léger). WhatsApp sur PC fait de petites vignettes : envoyer les liens depuis le téléphone (ou transférer un message préparé sur le téléphone).
- **Règle d'Ahmed : tout tourne sur internet (GitHub), sans son PC ni son intervention, « même s'il meurt ».**
- **PDF** : mise en page de lettre administrative (police à empattement, titre détaché, marges A4 25/22 mm, 45 mm pour signer et légaliser) ; aucune mention du site.
- **Statistiques GoatCounter** : événements `pdf-<slug>` (PDF fabriqués) et `recherche-vide/<mot>` (recherche sans résultat, chiffres retirés, une fois par mot) ; annoncés dans À propos et sous la recherche.
- **Robot privé** `Ah6259/documents-tunisie-robot` (dépôt PRIVÉ = dossier `../robot nuit`) : `releve.yml` le lundi et le jeudi à 1h07 (depuis le 13/10/2026 ; relève GoatCounter, clé en secret `GOATCOUNTER_CLE`, compteur **prix-eaux-tunisie** avec x) → `liste des documents demandes.md` ; `controle-matin.yml` chaque jour à 9h (journal écrit depuis moins de 26 h, pas d'échec signalé ; e-mail GitHub sinon ; les tests du site n'y sont plus refaits depuis le 10/10/2026 : c'est le robot `tests` du site).
- **Tâche Claude dans le cloud** `documents-tunisie-nuit` (créée par Ahmed via /schedule, 2h chaque nuit, https://claude.ai/code/routines/trig_01PPNDm6h4qk7N2mtKHJ7tHq) : une nouveauté au plus par nuit ; documents simples publiés seulement si tous les tests passent ; contrats et documents à risque en brouillon (`brouillons/` du dépôt privé) ; compte rendu dans `journal de nuit.md`.
- Contrôle des concurrents étendu (empreintes de mots et de noms de domaine complets ; un nom de rue de Tunis présent dans un crédit photo reste autorisé).
- **Lien vers l'annuaire gratuit « Avocats et notaires Tunisie »** (constante `ANNUAIRE` de generer.mjs, encart `#annuaire` avant les étapes) : 4 grands contrats, 4 démarches expliquées et reconnaissance de dette ; mariage = notaires (عدول الإشهاد) + annuaire des prestataires de mariage. Texte neutre (profession réglementée : jamais « meilleur », pas de classement), jamais dans le PDF (test + 2 sabotages), clic compté par page.js (événements `lien-avocats/<slug>` et `lien-mariage/mariage`).

## Prêt d'honneur (06/10/2026)
- Démarche `pret-d-honneur` + modèle `demande-pret-d-honneur` (textes communs `HONNEUR_*` dans documents.js ; champ `modele` d'un guide = lien vers un modèle, `attention` d'un modèle = encart « Important » avant le formulaire, `motscles` = mots de la recherche). Sources : décret n° 2026-148 (JORT, texte intégral non lu), **circulaire BCT n° 2026-08 lue** (dépôt UNIQUEMENT sur la plateforme en ligne de la banque depuis le 01/10/2026 : une lettre papier n'est pas prise en compte → la lettre sert à préparer), annonce BTS. Liens : annuaire des comptables + calculateur de crédit (événements `lien-comptables/…`, `lien-outils/…`). À revoir quand les banques publient leurs listes de pièces.

## Exemple du document — RETIRÉ le 07/10/2026 (demande d'Ahmed : on pouvait lire et recopier le document sans le télécharger)
- La section `#exemple` n'existe plus (test + sabotage). Les données `exemple` restent dans documents.js : elles servent seulement aux tests (chaque modèle se remplit sans trou).
## (historique) Exemple du document (06/10/2026)
- Section `#exemple` AVANT « Remplir le modèle » : la lettre remplie avec des données **fictives** (champ `exemple` de chaque modèle : `{ id: valeur | [fr, ar] }` ; sinon `ex` du champ ; sinon libellé), même rendu que le PDF (`feuilleExemple` de modele.js, fabriquée par generer.mjs), FR ou AR selon la langue, étiquette + filigrane « EXEMPLE / مثال », réduite (60 % de l'écran) avec `<details>` « Agrandir l'exemple ». **Nouveau modèle → lui donner un `exemple`** (CIN « 0XXXXXXX », jamais de vraie personne). Jamais imprimée (seul `#impression` l'est), pas d'événement GoatCounter ; tests + 3 sabotages.

## Pass Journée — partie payante (accord écrit d'Ahmed, 06/10/2026, même logique que le Pass Examen du Code de la route)
- **1 document PDF gratuit par jour et par appareil** (localStorage `dt-gratuit-v1` = { jour, doc }, dans un try). Retélécharger
  le MÊME modèle le même jour reste permis (correction). Un AUTRE modèle le même jour → écran `#pass-bloque` (« Vous avez téléchargé
  votre document gratuit du jour » → **Pass Journée 7 DT : tous les documents pendant 24 heures**, « Revenez demain », « J'ai déjà un code »
  avec le formulaire du code sur place). Pages et formulaire restent libres (plus d'exemple rempli depuis le 07/10).
- **Aperçu (07/10/2026, demande d'Ahmed)** : section `#apercu-carte` AVANT « Remplir le modèle », fenêtre réduite (420 px, 260 px
  sur téléphone ≤ 600 px) + bouton « ↑ Voir l'aperçu » (`#voir-apercu`) juste après « Télécharger le PDF ». Document gratuit du
  jour déjà pris sur un AUTRE modèle (sans Pass) → la fenêtre RESTE mais le document est figé (ne suit plus la saisie), brouillé
  (`brouiller()` : chaque lettre remplacée, illisible même sans le flou) et flou (`.apercu.fige`), sous le tampon `#apercu-bloque`
  « Pass Journée » (payer pour télécharger et voir plusieurs documents, lien pass/, « ou revenez demain ») qui secoue comme la
  cloche du site de l'eau (5 secousses / 12 s, 3 séries). Redevient lisible avec le Pass (événement `pass`). Testé (+ sabotage).
- `assets/pass.js` (chargé seulement par les 16 pages de modèle et pass/) ; `modele.js` appelle `PassJour.acces/bloquer/noter`.
  Statistique anonyme `pass-bloque/<slug>` (une fois par page ouverte) = mesure de la demande.
- Bouton « Pass Journée » : **jamais sur l'accueil** (décision d'Ahmed) ; seulement près de « Télécharger le PDF » (nouvel onglet,
  la saisie reste) et sur `pass/` (prix, avantages, « Paiement » D17/IZI 24 321 390, WhatsApp vert, formulaire Formspree
  `mwlpakqj` avec ligne `pour_activer`, « J'ai un code ») + `pass/conditions/` (vendeur « l'éditeur du site », jamais de nom de société,
  pas de TTC, pas de renouvellement automatique, aucune période payée remboursée, INPDP sans numéro). Pages fabriquées par generer.mjs.
- **E-mail OBLIGATOIRE (règle d'Ahmed, 24/11/2026)** : champ `#pass-email` (`type="email" name="email" required`) après le téléphone dans `#pass-form` (generer.mjs) ; `assets/pass.js` refuse un e-mail vide ou invalide et l'envoie à Formspree (champ `email` ; depuis le 25/11/2026 il est aussi dans la ligne `pour_activer`, voir plus bas). Un e-mail automatique enverra bientôt le code et les étapes du paiement. E-mail ajouté aux textes « données personnelles » (formulaire, conditions art. 9, À propos). Tests dans test_site.mjs (AR + FR, jsdom : vide / invalide refusés, rien n'est envoyé).
- Codes : dépôt **PRIVÉ** `Ah6259/documents-pass` (dossier `../pass (prive)`), bouton `pass` (paye / arret / liste) depuis
  l'application GitHub, nettoyage toutes les 6 h. Le site ne reçoit que `donnees/pass.json` : empreinte PBKDF2-SHA-256 salée (100 000 tours)
  + heure de fin UTC (24 h après « paye »). Clé de déploiement « robot-pass » (écriture sur ce dépôt seulement) dans le secret `CLE_SITE`.
- « Gratuit » seulement là où c'est vrai : « 1 PDF gratuit par jour », « étapes gratuites » (accueil, en-tête, pastilles, manifeste, À propos).
- Tests : partie « 4 bis » de test_site (1er PDF permis, 2e bloqué, lendemain permis, code valide/expiré/faux/arrêté, hors connexion,
  formulaire, conditions, pass.json) + 9 sabotages. Vecteur PBKDF2 commun avec le test Python du dépôt privé.

## Lien vers l'annuaire « Avocats et notaires » (06/10/2026, demande d'Ahmed : liens entre site et moteur)
- Bouton à bordure dorée `.cat-annuaire` à la fin de la rangée des catégories de l'accueil (`LIEN_AVOCATS` dans generer.mjs) + lien
  `.entete-annuaire` dans l'en-tête (logo seul sous 560 px) et le pied de page (page.js). Logo copié : `assets/logo-avocats-notaires.svg`
  (la CSP n'autorise que les images du site). Clic compté `lien-site/avocats`. Encarts « Faire relire par un avocat » inchangés. Test + 2 sabotages.
- **Bouton « Partager »** (06/10/2026, demande d'Ahmed) : icône ronde `.partager` dans l'en-tête de toutes les pages (page.js, FR+AR) ; menu de partage du téléphone (`navigator.share`), sinon WhatsApp (`wa.me`) avec l'adresse sans `#` ni `?lang` ; clic compté `partage/<page>` dans GoatCounter. Test dans test_site.

- **Vidéo de présentation** (06/10/2026) : `assets/video/presentation.mp4`, 1080 × 1920, + couverture et aperçu 1200 × 630 (`apercu-video.jpg`). Musique de fond : J. S. Bach, Aria des Variations Goldberg (enregistrement Musopen, CC0, Wikimedia Commons ; preuve dans le dossier privé `videos (outil)/preuves musique/`). Page **`video/`** (lecteur + gros bouton « Ouvrir le site » + Partager, og:video / og:image) : réglages `tools/page_video.json`, fabriquée par appelé par tools/generer.mjs. Le bouton « Partager » envoie un LIEN : la page vidéo + l'adresse du site dans le texte (`window.partagerLien`, bloc « vidéo de présentation » en fin du JS commun), jamais le fichier. Test `node tools/test_video.mjs`.
  Pour la refaire : `python fabriquer.py documents` puis `python brancher_partage.py documents` dans le dossier PRIVÉ du PC `videos (outil)/`.

- **Langue en mémoire (06/10/2026)** : la mémoire du navigateur (localStorage) est PARTAGÉE par tous les sites d'ah6259.github.io : `page.js` n'accepte que « fr » ou « ar » (sinon langue par défaut). Ne jamais écrire une autre valeur sous la clé « langue ».
- **Schéma « Case par case » (07/10/2026, demande d'Ahmed)** : champ `schema` d'un guide (img, cases {n, qui T/A/G, fr, ar},
  gris) → section `#schema` (.protege) après « Explication seulement ». Traite : `assets/illustrations/traite-cases.svg`,
  dessin ORIGINAL (disposition de la traite normalisée observée sur des exemples publics, jamais leurs photos), marqué
  « SPÉCIMEN · نموذج », sans vrai RIB ni vrai nom (le test le vérifie). Défile horizontalement sur téléphone.

## ANETI (08/10/2026, règle d'Ahmed)
L'ANETI (emploi.nat.tn) refuse les connexions venant de l'étranger (GitHub, cloud) : elle est lue DEPUIS LE PC d'Ahmed par la tâche
Windows « Concours-ANETI » du dépôt `alerte-concours-tunisie` (`tools/aneti_pc.py`, pages listées dans `tools/aneti_a_lire.json`).
Les pages brutes arrivent dans `alerte-concours-tunisie/donnees/aneti/` : ce site pourra y chercher de NOUVEAUX documents
(formulaires, attestations, démarches) — à écrire dès le 1er relevé, en ajoutant au besoin les pages utiles dans aneti_a_lire.json.
- **Documents des ministères (08/10/2026)** : la veille hebdomadaire du site des concours (`robot/veille_ministeres.py`) relève aussi les
  formulaires officiels des sites des ministères → liste `documents` de `alerte-concours-tunisie/donnees/ministeres.json`
  (titre + lien officiel). Liste PROPOSÉE à Ahmed : on ne crée un document ici qu'avec son accord.
- **5 formulaires officiels ajoutés (09/10/2026, « ajoute 1, 2, 3 et 4 » d'Ahmed)**, rubriques reprises des formulaires des ministères
  (relevés par la veille du site des concours) : `demande-acces-information`, `recours-acces-information` (tadhallom auprès du chef
  de l'organisme), `requete-inai-acces-information` (le « modèle de requête » de la Justice est en fait la requête à l'INAI),
  `requisition-immatriculation-fonciere` (مطلب تسجيل اختياري, réf. 03-06.01-02) et `demande-mise-a-jour-titre-foncier` (مطلب تحيين,
  réf. 03-06.33-02). Sources ajoutées : `inai`, `pm_acces`, `opf` (Domaines de l'État / ONPF). Délais de la loi 2016-22 marqués « à vérifier ».

- **Adresse depuis le 11/10/2026 : https://documents.clicvia.com/** (domaine clicvia.com d'Ahmed, ligne DNS `CNAME documents → ah6259.github.io` nuage gris, fichier `CNAME`). L'ancienne adresse ah6259.github.io/documents-tunisie/ redirige seule. Site à la racine « / » : `BASE_SITE` de assets/page.js (sw.js, vidéo) ; GoatCounter garde le préfixe `/documents-tunisie`. Si l'outil vidéo réécrit le bloc VIDEO_SITE, remettre `"base": BASE_SITE` et l'ORIGINE documents.clicvia.com.

- **Visibilité Google (12/10/2026, règle commune § 8)** : liens vers nos autres sites en `https://<site>.clicvia.com/` (jamais `ah6259.github.io`), lien « Tous nos services » → https://clicvia.com/ dans le pied de page, `robots.txt` avec ligne Sitemap, `sitemap.xml` daté, JSON-LD sur l'accueil, clé IndexNow `377f054ba9c5ed40d6796adc8d87d1e8.txt` à la racine (ne pas supprimer : robot `indexnow` du portail). Contrôle : `node "outils visibilite/controle.mjs"` (dépôt projets-ahmed). Sitemap envoyé dans Search Console par Ahmed le 12/10/2026.

- **Google + Bing (12/10/2026)** : sitemap envoyé par Ahmed dans Google Search Console et dans Bing Webmaster Tools (site clicvia.com/), indexation de l'accueil demandée. Pour un nouveau site : mêmes gestes, voir `nouveau site - procedure.md` § 4 étape 5 (dépôt projets-ahmed).

- **Page Facebook Clicvia (12/10/2026)** : https://www.facebook.com/1327283777142447 — le robot `facebook` du dépôt du portail (`Ah6259.github.io`, `tools/facebook.mjs`, chaque jour 18h05) publie tout seul une page de ce site à son tour (titre, description et image `og:image` lus sur la page : les garder soignés). Ahmed ne publie rien à la main. Détail et dépannage : `nouveau site - procedure.md` § 4 étape 6 (dépôt projets-ahmed).

## Visiteur simulé (18/10/2026, règle générale)
- `python tools/visiteur_simule.py` (outil COMMUN, copie identique dans chaque site : ne pas le modifier ici) : liens/images morts, puis Chromium à 390 px (page trop large, image cassée, « NaN/undefined », page vide) + scénarios `tools/scenarios-visiteur.json` (recherche, filtres, résultat affiché, groupes « croissant »). Lancé par tests.yml. Nouvelle recherche, nouveau filtre ou nouveau formulaire → ajouter un scénario. Page `video/` : `preload="none"` (la couverture reste affichée ; la page finit de charger sans attendre la vidéo, moins de données sur téléphone ; le visiteur simulé la voyait « non chargée » avec `metadata`).

- **18/10/2026 (VS.5, « Fais » d'Ahmed)** : la recherche de l'accueil affiche le nombre de résultats (`#compte-recherche`, page.js `afficherCompte`) :
  « 3 documents », « 1 document », « Aucun document » ; en arabe « عدد الوثائق: N » (toujours le chiffre) / « لا توجد أي وثيقة » ; caché sans
  recherche ni catégorie. Tests FR + AR dans test_site.mjs ; 2 scénarios du visiteur simulé (groupe « recherche-compte » : « contrat » ≥ « procuration »).

- **18/10/2026 (Pass : case du code, leçon de l'immobilier)** : sur `pass/`, la carte « J'ai un code » (`#code-acces`, formulaire `#code-pass`, champ `#code-pass-saisie`) est maintenant EN HAUT, juste sous `#pass-etat`, avant l'offre (gabarit dans `tools/generer.mjs`) — visible quel que soit l'état du téléphone ; un code tapé remplace l'ancien (`dt-pass-v1`). Ce site n'a PAS d'essai gratuit (test : aucun « essai gratuit » dans pass/, conditions, pass.js). Tests « Pass : … » dans test_site.mjs.

- **Lieux officiels (18/10/2026, règle commune § 11.11)** : test_site.mjs vérifie que toute liste « Gouvernorat » = les 24 de La Poste, rien d'autre ; la liste des commissariats régionaux de l'éducation (champ `delegation`) = un par gouvernorat avec Tunis 1/2 et Sfax 1/2 (exceptions relues) ; aucune autre liste de lieux (ville = texte libre).

- **Recherche « au son » (18/10/2026, règle commune § 27)** : la recherche de l'accueil utilise `assets/son.js` (outil commun de projets-ahmed, copié TEL QUEL, chargé sur l'accueil seulement, compté dans le `?v=` de generer.mjs) : Djerba = Jerba, « procurration » = « procuration » (l'ancienne recherche « mot contenu » reste valable). Test dans test_site.mjs (paires + « zzzzqqq » = 0).

- **19/10/2026 — Visiteur simulé : contrôle des ESPACES (règle commune § 29)** : nouvelle copie commune installée, 0 anomalie, aucun défaut d'espace sur ce site.

- **20/10/2026 — Rappel de fin du Pass Journée (demande d'Ahmed ; pas de Telegram ni d'e-mail, la page parle au client)** : `afficherRappel()` de
  `assets/pass.js` (pages de modèle + pages Pass) met sous l'en-tête un bandeau `#rappel-pass` dans les 6 dernières heures (dernier quart des 24 h),
  au plus 1 fois par jour (mémoire `dt-pass-rappel-v1`) : « Merci pour votre inscription ! Votre Pass Journée se termine le JJ/MM/AAAA à HH:MM »,
  bouton doré « Renouveler mon Pass » (`pass/#offre`), lien « Donner mon avis » (`#avis` de l'accueil), croix ; après la fin (≤ 30 jours) :
  « terminé — merci ! » une fois. FR + AR (redessiné au changement de langue), tests « rappel du Pass » dans test_site.mjs ; ?v= refait par generer.mjs.
- **Étapes 1-2-3 de l'accueil (22/10/2026, Ahmed : « sur une ligne, de gauche à droite », règle pour tous ses sites)** : « Comment ça marche ? »
  (`#comment .comment`, generer.mjs) = 3 étapes sur UNE rangée au téléphone, numéro en pastille `.num` sur l'icône (titres sans « 1. »,
  2 lignes au plus à 390 px) ; test dans test_site.mjs. Les « Étapes » détaillées des pages modèles (`ol.schema`, 4 à 7 étapes avec
  explication) restent en colonne : à changer seulement sur décision d'Ahmed (on perdrait les explications).
- **Rangée des étapes des 33 pages de modèles et démarches (22/10/2026, « 4 oui » d'Ahmed)** : AJOUTÉE en haut de « Les étapes »
  (`nav.rangee-etapes`, generer.mjs), la liste détaillée `ol.schema` reste dessous, inchangée. Pastille dorée numérotée + titre COURT
  (`ETAPES_COURTES` de documents.js : clé = titre complet fr, valeur = [court fr, court ar] ; nouvelle étape = lui donner son titre court,
  le test l'exige, ≤ 20 caractères, aucun mot plus large qu'une case de 64 px) ; chaque case = lien vers `#etape-N` de la liste détaillée.
  Une seule ligne : 4-5 étapes tiennent à 390 px, 6-7 défilent DANS la rangée (ombre au bord + « ↔ Glissez… » sous 454/518 px), jamais la page ;
  arabe de droite à gauche. Mesuré dans Chromium à 390 px avec les vraies polices (Figtree, Noto Kufi Arabic) : 66 pages FR+AR, page = 390 px,
  2 lignes au plus, aucun débordement. Tests dans test_site.mjs.

- **RÈGLE D'AHMED (25/10/2026, règle commune § 44) : la page « Comment fonctionne le site ? » (`a-propos/`, FR + AR, h1 « Comment fonctionne le site ? » / « كيف يعمل الموقع؟ ») est mise à jour à CHAQUE modification visible, dans le même envoi** (nouveau document, fonction changée ou retirée). Elle est FABRIQUÉE par `tools/generer.mjs` (bloc « à propos ») : cartes `#fonctionnement` (chaque fonction en une ligne), `#gratuit-pass` (1 PDF gratuit par jour, Pass Journée), puis méthode (mises à jour automatiques, site indépendant), limites, vos données, crédits, droits. Liens : pied de page de toutes les pages (`page.js`, « Comment fonctionne le site ? »), accueil (`#lien-fonctionnement` sous « Comment ça marche ? » + lien de « Pourquoi nous faire confiance ? »). **Test `FONCTIONS` dans `tools/test_site.mjs`** (repère dans le code -> phrase attendue dans la page) : fonction présente mais non expliquée = test rouge = publication bloquée. Nouvelle fonction = une ligne dans `FONCTIONS` + son explication FR + AR dans generer.mjs, puis `node tools/generer.mjs`.

- **08/11/2026 — plan SEO d'Ahmed appliqué à ce site (phase 2 ; contrôle commun `outils visibilite/controle_seo.mjs` de projets-ahmed ;
  plan : `consignes des taches/seo-documents.md`)** : `titreSeo()` / `descSeo()` dans `tete()` de tools/generer.mjs (titre <= 70 caractères :
  le suffixe arabe « – نماذج… » saute s'il dépasse, puis coupe à un séparateur ; description <= 165 coupée en fin de phrase). Avant : titres de
  77 à 113 caractères, descriptions jusqu'à 289. Tests verts (site, 37 sabotages, robot, sw, avis, vidéo). Reste (phase 2 point 7) :
  une adresse par langue (FR et AR mêlés sous lang="fr").

## Page 404 commune + liens Confidentialité / Conditions (17/11/2026, liste des « 20 points » d'Ahmed)
- `404.html` + `404.js` à la racine (modèle `outils communs/page-404/` de projets-ahmed : le modifier là-bas puis
  `installer.py site "Documents Tunisie" "#8C2B3A"`) : cherche la page sur nos sites avant « Page introuvable ».
- Pied (assets/page.js) : liens https://clicvia.com/confidentialite/ et /conditions/ (versions ar/ quand la page est en arabe) ; ligne
  ajoutée dans « Comment fonctionne le site ? ». test_site.mjs bloque si la 404 ou un lien manque (chaque page, AR + FR) ; 404.html exclue de test_sw / test_avis.

## 21/11/2026 — Mode sombre lisible (signalé par Ahmed : mots illisibles en sombre)
- En sombre, `--p` / `--or` deviennent clairs : le texte blanc posé dessus (bouton « إرسال », PDF, catégories, vidéo, puces des étapes, paiement) passait sous 3 de contraste.
  Bloc « Mode sombre lisible » à la fin de `assets/style.css` (`@media (prefers-color-scheme:dark){ :root:not([data-theme="light"]) … }`) : texte foncé sur l'accent, fonds blancs codés en dur -> `var(--carte)`, verts WhatsApp foncés, fond de secours du bandeau foncé. Mode clair inchangé.
- Règle : toute nouvelle couleur d'accent avec texte blanc = sa ligne dans ce bloc ; contrôle Playwright (contraste ≥ 4,5 en sombre, accueil + pass + modèles) : 0 défaut. `?v=` refait par generer.mjs.

## 21/11/2026 — UNE ADRESSE PAR LANGUE, ARABE À LA RACINE (règle commune § 8 point 9 ; méthode de Concours et de Code de la route)
- **DÉCISION D'AHMED (21/11/2026, « les Tunisiens lisent l'arabe ») : l'ARABE est la langue principale, à l'adresse principale ; le français est sous `fr/`.**
  (Le matin du 21/11, une 1re version mettait le français à la racine et l'arabe sous `ar/` : remplacée le jour même.)
- Avant : FR et AR mêlés dans chaque page (spans data-l) sous lang="fr" ; contrôle commun « hreflang : aucun ». Maintenant `tools/generer.mjs`
  fabrique toujours les pages bilingues, puis `tools/langues.mjs` (`versions()`) écrit `<chemin>/index.html` = ARABE seul (lang="ar" dir="rtl",
  `data-langue-fixe="ar"`, `data-autre-langue`, titre = H1 arabe + « | وثائق تونس » ≤ 70, description = 1er paragraphe arabe ≤ 165, canonical /
  og:url à la racine, og:locale ar_AR, FAQ JSON-LD arabe seulement) et `fr/<chemin>/index.html` = français seul (lang="fr", canonical / og:url `fr/…`,
  og:locale fr_FR, WebSite et fil d'Ariane vers fr/, fichiers pris à la racine : data-racine un niveau plus bas, `data-site` = dossier des pages).
  hreflang ar (racine) / fr (fr/) / x-default (= arabe, racine) sur les deux. 37 pages × 2 = 74 pages. Plan du site : AR + FR (+ video/), sans ar/.
- **`ar/<chemin>/index.html` = RENVOIS** (`renvoi()` de langues.mjs) des adresses arabes publiées le matin du 21/11 : `noindex, follow`, canonical
  vers la racine, `<meta http-equiv="refresh" content="0; url=…">` (pas de script : la CSP l'interdirait ; la meta refresh n'est pas concernée par
  la CSP) + lien, hors du plan du site, refaits par le générateur. test_sw / test_avis ignorent `ar/` (vérifié par test_site.mjs).
- **Ne JAMAIS modifier `fr/` ni `ar/` à la main** (ni les pages arabes de la racine) : modifier le générateur ou les données puis
  `node tools/generer.mjs` (le test « pages à jour » couvre tout).
- `assets/page.js` : sur une page à langue fixe, la langue est celle de l'adresse ; le bouton de langue ouvre l'autre adresse (mêmes paramètres,
  même ancre ; crochet `window.allerVers` pour les tests) et garde le choix ; un ancien lien `?lang=fr` renvoie vers fr/ (`?lang=ar` reste à la
  racine) ; une langue gardée renvoie seulement si le visiteur vient d'une page du site — pas d'un renvoi ar/ — (jamais depuis Google ou un lien
  partagé, jamais pour un robot ni dans un cadre). Liens des pages (logo, pied, rappel du Pass de pass.js) = `window.racinePages()` ; fichiers =
  `data-racine`. Le PDF garde son choix de langue (FR / AR / les deux).
- `video/` garde UNE adresse (`?lang=`, arabe par défaut) : generer.mjs retire `data-langue-fixe` de la page tirée de a-propos/ (arabe) ; le
  partage envoie le site dans la langue (`/` arabe ou `/fr/`), « Ouvrir le site » suit la langue (bloc vidéo de page.js).
- Tests : `page(chemin)` ouvre fr/<chemin>, `page(chemin, "ar")` la racine ; boucle des pages sur AR + FR ; bloc « une adresse par langue »
  (hreflang réciproques avec x-default arabe, canonical, og:url, og:locale, une langue par page, titres arabes uniques ≤ 70, descriptions 40-165,
  liens internes valides dans la même langue, jamais vers ar/, renvois ar/ noindex vers la racine, plan du site sans ar/, `?lang=fr` → fr/,
  pas de renvoi pour un robot, un lien partagé ou une arrivée par ar/) ; 7 sabotages ; test_avis, test_video, test_sw et les scénarios du visiteur
  simulé adaptés (fr/ et racine). Ligne « Une adresse par langue » dans « Comment fonctionne le site ? » + `FONCTIONS`. `CACHE_VERSION` 7.
- Même jour : contraste ≥ 4,5 en mode clair : étiquette « À vérifier » (`--or-texte`), boutons WhatsApp `.partage` / `.btn-wa` en #167A43.

## 21-22/11/2026 — Google + IA (demande d'Ahmed : « que Google et les IA indexent nos sites »)
- État Search Console (21/11) : documents.clicvia.com/ et /fr/ « URL is unknown to Google » (jamais découvertes : le passage de l'arabe à la
  racine date du 21/11 ; plan du site à renvoyer dans Search Console par Ahmed).
- Accueil : JSON-LD WebSite + éditeur `Organization` Clicvia (sameAs page Facebook) dans `tools/generer.mjs` (gardé par langues.mjs sur les deux langues).
- `llms.txt` réécrit (arabe à la racine, français sous fr/, liste des modèles et démarches, SANS chiffre) ; l'ancien (outil commun du 13/10)
  donnait les adresses d'AVANT le changement de langue.
- « Comment fonctionne le site ? » (AR + FR) : « Publié par Clicvia… pour nous écrire : Votre avis » (carte « Méthode et sources officielles »).

## 25/11/2026 — Parcours d'achat COMMUN des Pass (règle commune § 70, référence : `outils communs/pass-commun/CONSIGNES.md` de projets-ahmed)
- Le **code de commande est créé AU FORMULAIRE** de `pass/` (`nouveauCodeCommande()` de `assets/pass.js`, `crypto.getRandomValues`, MÊME alphabet
  et MÊME longueur que les codes d'accès : 8 caractères sans O/0/I/1, affiché `ABCD-EF23`). Il part à Formspree (champ `code` + ligne
  `pour_activer` = `action: paye ; nom: … ; telephone: … ; code: ABCD-EF23 ; email: …`). Les codes déjà vendus marchent comme avant (pass.json inchangé).
- « Dernière étape » (`#apres-pass`, remplace le formulaire) : code en GROS (`.code-commande`, dir ltr) + phrase « C'est votre numéro de commande… »,
  paiement en 3 étapes (motif = le code, `.motif-code` rempli par le script ; en arabe 24321390 sans espaces), bouton WhatsApp pré-rempli AVEC le
  code, « Ensuite », filet de sécurité (code oublié dans le motif), « Nouvelle commande ».
- **« Vous le recevez aussi par e-mail » CACHÉE** (`<span class="email-auto" hidden>`) : l'e-mail automatique n'est pas en service ;
  la montrer le jour où il l'est = `const EMAIL_AUTO = true;` dans assets/pass.js (test : cachée aujourd'hui ET visible dans un essai avec `EMAIL_AUTO = true`, AR + FR ; 3 sabotages).
- **Message WhatsApp de la preuve = code + NOM** (demande d'Ahmed du 25/11) : « Voici ma preuve de paiement — Documents Tunisie — code <CODE> — <nom> — <formule> »
  (AR « هذا وصل الدفع — وثائق تونس — الرمز … — <nom> — … ») ; le nom vient du formulaire et n'est JAMAIS gardé dans le téléphone : au retour sur la page,
  le bandeau et son bouton WhatsApp n'ont que code + formule. Test FR + AR + 2 sabotages.
- **Aucune promesse d'e-mail tant que `EMAIL_AUTO = false`** (25/11) : étiquette « E-mail » / « البريد الإلكتروني » (la suite « (vous y recevez votre code
  et les étapes du paiement) » est dans `<span class="email-promesse" hidden>`, montrée par pass.js seulement si EMAIL_AUTO) ; erreur « Indiquez votre e-mail. »
  / « اكتب بريدك الإلكتروني. » (la version longue seulement si EMAIL_AUTO). Tests FR + AR (cachée aujourd'hui, visible avec EMAIL_AUTO = true) + 2 sabotages.
- Mémoire du téléphone `pass-commande` = `{code, formule, date}` SEULEMENT (60 jours) ; au retour sur `pass/` : bandeau `#commande-attente`
  (code — formule, paiement, WhatsApp, « En attente de votre paiement ») et le site essaie le code tout seul (`reprendreCommande()` = même
  vérification que « J'ai un code ») : activé = Pass ouvert (« Paiement reçu »), clé effacée. Pages de modèle : code prérempli dans « J'ai déjà un code ».
- Dépôt privé `documents-pass` : bouton `pass` / `paye` avec case « code » (active CE code, refuse mauvais format ou doublon ; vide = ancien
  comportement) ou case « ligne » (toute la ligne `pour_activer` collée) ; case « email » facultative.
- Tests : bloc « parcours commun des Pass » de test_site.mjs (FR + AR) ; 23 sabotages « Pass : … » ajoutés dans sabotage.mjs (67 en tout) ; ligne FONCTIONS
  « code de commande créé au formulaire ».

## 25/11/2026 — E-mail de confirmation automatique EN SERVICE (A.17, méthode commune `outils communs/email-clients/BRANCHER-UN-SITE.md` de projets-ahmed)
- `assets/pass.js` : `EMAIL_AUTO = true` ; `envoyerEmail()` envoie au service commun `https://api-email.clicvia.com/inscription` (Worker Cloudflare
  + Resend, copie à Ahmed) le JSON `{ site: "documents", langue: "ar"|"fr", nom, email, code: "ABCD-EF23", formule: "Pass Journée - 7 DT - 24 heures" }`
  (champs attendus par `verifier()` de worker.js / clé `documents` de sites.json). Appelé UNE fois par code de commande, juste avant Formspree,
  après toutes les vérifications, jamais si le piège `_gotcha` est rempli ; sans attendre la réponse, jamais bloquant (Formspree reste la voie principale).
  Retour en arrière en un mot : `EMAIL_AUTO = false` (phrases cachées, rien envoyé ; testé).
- Phrases « (vous y recevez votre code et les étapes du paiement) », « Vous le recevez aussi par e-mail » et erreur longue affichées par le script
  (toujours `hidden` dans la page : jamais promises sans lui). CSP `connect-src` + `https://api-email.clicvia.com` (`EMAIL_API` de generer.mjs).
- « Comment fonctionne le site ? » (AR + FR) : « E-mail de confirmation : dans la minute qui suit… » + « Vos données » (Resend, rien n'est gardé) ;
  conditions art. 9 aussi. Ligne FONCTIONS.
- Tests (test_site.mjs, FR + AR) : promesses visibles, e-mail vide refusé sans rien envoyer, UNE demande JSON au service avec CE code, CSP, un seul
  e-mail si Formspree échoue puis le client réessaie, piège, retour en arrière, et le JSON ACCEPTÉ par le vrai `verifier()` (worker.js + sites.json lus
  dans projets-ahmed s'il est à côté ; sinon contrôle sauté, jamais en échec sur GitHub). 9 sabotages de plus dans sabotage.mjs (76 en tout).

## 25/11/2026 — Pass : MODULE COMMUN du parcours d'achat (PASS.1, règle commune § 70.8 ; `outils communs/pass-commun/` de projets-ahmed)
- La page pass/ (arabe) et fr/pass/ chargent `assets/pass.js` (codes d'accès, PDF gratuit du jour, Pass ouvert, rappels : inchangé), puis
  **`assets/pass-commun.js`** (COPIE EXACTE du module de projets-ahmed, empreinte `assets/pass-commun.empreinte` : NE JAMAIS LA MODIFIER ICI ; on
  améliore le module puis `python3 "outils communs/pass-commun/synchroniser.py"`), puis **`assets/pass-reglages.js`** (propre au site : arabe d'abord,
  formule unique, code `PASS.alphabet` / `PASS.longueur` affiché ABCD-EF23, textes du site, `pour_activer`, `dejaActif`, `attendreRetour` = après la
  revérification du Pass gardé (`window.PASS_PRET`), `essayerCode` = `activerCode()`, motif / ligne du bandeau / case du code remplis par
  `apresRemplir`, `#commande-deja` au retour, `passOuvert` « Paiement reçu… », 2e bouton « Nouvelle commande » du bandeau relié au premier).
  Restent dans pass.js : `FORMULE`, `joliCode`, `formuleLisible`, `lireCommande` (aussi `PassJour.commande`), `remettreCommande()` et, sur les pages de
  modèle, `codeCommandeSurModele()` (code de la commande déjà écrit dans « J'ai déjà un code »). generer.mjs : 2 scripts sur pass/ (comptés dans le `?v=`),
  attributs `data-code`… `data-email-auto`, `data-etat-commande`, ids `nouvelle-commande` / `nouvelle-commande-attente`.
- Rien ne change pour le visiteur (comparaison avant / après AR + FR : 118 étapes sur 134 identiques, les autres = texte d'un bloc caché, attribut
  interne, mémoire abîmée effacée) ; différence voulue : piège anti-robot rempli = commande pas gardée.
- Tests : bloc « module commun du Pass » de test_site.mjs (empreinte, copie identique si projets-ahmed est à côté — variable `PROJETS_AHMED` —,
  scripts, module branché) ; sabotage.mjs : les sabotages « Pass : … » visent maintenant pass-reglages.js / la copie du module, + 3 nouveaux (79).

## 25/11/2026 — Vers le Pass Journée : phrase propre à chaque document + clics comptés ; PAS de gratuité (décision d'Ahmed)
- Rien sur l'accueil ni dans l'en-tête (décision d'Ahmed, à garder). Prix et « 1 document PDF gratuit par jour » inchangés : rien de gratuit en plus.
- **Sous « Télécharger le PDF »** des 27 modèles (`PASS_MODELE(d)` de tools/generer.mjs) : phrase LIÉE AU DOCUMENT `#pass-accroche`, puis le bouton doré
  « Pass Journée 7 DT : tous les documents pendant 24 heures » (-> pass/, nouvel onglet), puis la ligne « 1 document PDF gratuit par jour sur ce téléphone. ».
  FR (fr/) : « Besoin d'une autre attestation de travail aujourd'hui, ou d'un autre document ? » ; AR (racine) : « تحتاج إلى شهادة عمل أخرى اليوم، أو إلى وثيقة أخرى؟ ».
  Le nom de chaque document (avec son article en français, accordé en arabe) est dans `AUTRE` de generer.mjs : **nouveau modèle = une ligne dans `AUTRE`**
  (sinon la construction s'arrête avec un message).
- **Clics vers pass/ comptés** (page.js, tout lien `data-clic`) : événements GoatCounter `/documents-tunisie/clic/pass-modele` (phrase sous le téléchargement),
  `…/clic/pass-blocage` (écran « document gratuit du jour déjà pris »), `…/clic/pass-apercu` (tampon de l'aperçu brouillé), `…/clic/pass-rappel`
  (« Renouveler mon Pass », pass.js). Rien si GoatCounter est bloqué. Dans GoatCounter : chercher « clic/ ».
- « Comment fonctionne le site ? » (FR + AR) : ligne « Pass Journée sous le téléchargement » + clics dans « Vos données » ; FONCTIONS (23).
- Tests : bloc « 25/11/2026 » de test_site.mjs (27 modèles × 2 langues, aucune gratuité promise, liens comptés, faux GoatCounter / GoatCounter bloqué) ;
  4 sabotages (83). `SABOTAGE=<mot> node tools/sabotage.mjs` ne lance que les sabotages dont le nom contient ce mot (essai rapide ; GitHub les lance tous).
- **25/11/2026 — plan Google B.2** : date honnête de chaque adresse du plan du site (`tools/lastmod.mjs`, mémoire `donnees/lastmod.json`, empreinte du contenu sans dates ni ?v= ; page inconnue = date retrouvée dans git) ; test dans test_site.mjs. Aucune page maigre retirée (B.1 : les 73 adresses sont de vrais modèles et guides).

## 29/11/2026 — une page = une seule langue, y compris les textes CACHÉS (règle commune § 73, « corrige maintenant » d'Ahmed)
- Défauts vus par `controle_seo.mjs` : accueil arabe avec `aria-label="Rechercher un document"`, page arabe de la traite avec l'alt français du
  schéma, pass/ arabe avec `title` / `aria-label` « Voir comment faire » ; et la description de fr/traite-lettre-de-change/ contenait « كمبيالة »
  (retiré du texte `bref` français de documents.js).
- Mécanisme : dans tools/generer.mjs, un texte caché (alt, aria-label, title, placeholder) s'écrit en français suivi de `data-ar-<attribut>="…"` ;
  `attributsLangue()` de tools/langues.mjs (appelée par `versions()`) met la valeur arabe sur la page arabe (racine) et retire `data-ar-…` des deux.
- Test « une seule langue aussi dans les textes CACHÉS (§ 73) » de tools/test_site.mjs : TOUTES les pages .html construites (hors tools/) — <title>
  (page et SVG), alt, aria-label, title, placeholder, meta description / og / twitter ; page non arabe : aucune lettre arabe hors lang="ar" et bouton
  de langue ; page arabe : aucune phrase française ; aucun data-ar-… laissé. 2 sabotages ajoutés dans sabotage.mjs (+ ancre d'un ancien sabotage
  mise à jour) : `SABOTAGE=langue node tools/sabotage.mjs` -> 9/9 attrapés. ?v= refait par generer.mjs (documents.js changé).

## 30/11/2026 — textes COMMUNS du parcours d'achat (Ahmed : « tous les sites ont la même chose ; on modifie à UN endroit »)
- Bouton « J'ai payé : envoyer la capture du reçu », phrase « Sans capture… », numéro de commande, « Vous le recevez aussi par e-mail », filet « code oublié »,
  « Nouvelle commande », étapes du paiement D17 / IZI et message WhatsApp : écrits UNE fois dans le bloc `PARCOURS` du module commun
  (`outils communs/pass-commun/pass-commun.js` de projets-ahmed, copie `assets/pass-commun.js`). Ici : seulement des éléments `data-pc="<clé>"` dont le
  texte est écrit à la construction (`tools/pass_commun_textes.py|.mjs`, COPIES du module : ne pas les modifier ici) et réécrit par le module ; bouton de
  preuve `href="https://wa.me/21624321390"` sans message (le module l'écrit). **Modifier un de ces textes = le module, puis `synchroniser.py`,
  reconstruire, tests, envoyer** (robot `pass-commun.yml`). Le test du site (`verifierSite`) refuse un texte commun écrit à la main ou différent du module.

## 30/11/2026 — Étape de paiement : nouveau modèle (module commun, règle § 74)
- L'étape de paiement des Pass / Alertes est maintenant ÉCRITE PAR LE MODULE COMMUN (bloc `PAIEMENT` de `assets/pass-commun.js`, copie du module de
  projets-ahmed) : 4 applications sur une ligne (D17, izi, Flouci, Wafacash, logo complet + « Ouvrir › », Google Play ; App Store sur iPhone),
  « ? » jaune animé sur D17 et izi (écran de transfert de CETTE application : `assets/paiement/transfert2-d17.svg` / `transfert2-izi.svg`,
  vérifiés sur les captures d'Ahmed du 30/11), « Faites un transfert : » puis « Numéro : [24 321 390] » et « Montant : [prix] » en cases jaunes
  sur deux lignes, « Motif : [CODE] (n° de commande) », nouvelle phrase de confiance (4 applications). Après une commande, le montant devient
  celui de la formule choisie. Plus de « ? » sous le montant, ni « Sur iPhone : … », ni « Dans D17 : Transfert d'argent… ».
- Balisage : `etape_paiement` / `etapePaiement` de `tools/pass_commun_textes.py|.mjs` (COPIES du module) ; ici seulement le MONTANT et le MOTIF
  « avant commande » propres au site. Style : bloc `/*PAIEMENT-COMMUN-DEBUT*/ … /*PAIEMENT-COMMUN-FIN*/` à la fin de `assets/style.css` ; images :
  `assets/paiement/` (logos WebP, PNG de l'e-mail `email-*.png`, écrans) — tous recopiés par `synchroniser.py` : NE JAMAIS LES MODIFIER ICI.
- Garde-fou : le test du site (`verifierSite`) refuse une étape écrite à la main ou différente du module, un style ou un logo différent du module.
  Améliorer l'étape = le module (projets-ahmed), puis `synchroniser.py`, reconstruire, tests, envoyer (robot `pass-commun.yml`).

## 05/12/2026 — DESIGN.1 (§ 77, même amélioration que voiture.clicvia.com)
- Contrôle commun `audit_accueils.mjs` : avant, liens du pied à 23,6 px (D6 ; « كل الوثائق », « بيع سيارة »… = liens du pied, pas les catégories) et petite ligne
  sous le nom du site coupée sur téléphone (« 1 PDF gratuit par jour · français et »…) ; après : 0 défaut (arabe et fr/, 390 et 1280 px).
  Bloc « DESIGN.1 » avant le bloc PAIEMENT-COMMUN d'assets/style.css : `footer nav a{min-height:44px}`, `.deborde-fin` prêt (pas de menu qui défile ici),
  `.logo-nom small` sur 2 lignes au-dessus de 380 px (caché en dessous, comme avant). Test « DESIGN.1 » de tools/test_site.mjs (vérifié par sabotage) ; ?v= refait par generer.mjs.

## 06/12/2026 — « Plus de confiance » sur le Pass Journée (étude « Pass sans achat » d'Ahmed ; EN LIGNE le 06/12/2026, tests verts)
- Vendeur nommé dans l'étape de paiement (module commun 2026-12-06b, texte `paieVendeur` : « Vendu par Clicvia (clicvia.com), éditeur de sites web en Tunisie »).
- pass/ (generer.mjs) : formulaire « Demander mon Pass Journée » juste sous l'offre ; « Comment ça marche ? » après (dit « ci-dessus ») ; « J'ai un code » reste en haut.
  À 390 px : formulaire à 1 389 px au lieu de 1 854 (arabe, racine), 1 471 au lieu de 2 018 (fr/). Tests « juste sous l'offre » et « vendeur nommé ».
- « Comment ça marche ? » COMPACT (règle commune § 66.6, Ahmed 06/12/2026) : `section.comment-pass` > `details.comment-pli` replié, titre + pastille « N étapes » ;
  style en fin d'assets/style.css (avant PAIEMENT-COMMUN) ; test « compact (§ 66) » (vérifié par sabotage).

## 10/12/2026 — BING.FR : Bing montrait la page ARABE pour une recherche FRANÇAISE (« contrat de vente voiture tunisie », « attestation de travail »)
- Cause : <head> correct (hreflang réciproques, canonical, lang), MAIS aucune page n'avait de lien <a> lisible sans script vers l'autre
  langue (bouton de langue fabriqué par page.js, en-tête et pied vides dans le HTML) : pour Bing les pages fr/ étaient orphelines (plan
  du site seulement), et Bing ne prend hreflang que comme indice faible ; l'adresse arabe porte en plus le mot-clé français (slug).
  Plan du site sans xhtml:link ; titres FR jusqu'à 74 caractères, descriptions jusqu'à 165 (Bing coupe / réécrit).
- Réparé dans `tools/langues.mjs` (+ `generer.mjs`) : `<p class="autre-langue">` avant le pied avec `<a hreflang rel="alternate">` vers
  l'autre version (texte dans la langue de la page, § 73) ; `<meta http-equiv="content-language">` ar / fr ; `titreFr()` ≤ 60 sans coupe
  au milieu, descriptions ≤ 155 (FR et AR) ; plan du site avec xhtml:link ar / fr / x-default. Test qui bloque dans test_site.mjs
  (bloc « une adresse par langue » + « plan du site … xhtml:link »), vérifié par sabotage.

## 15/12/2026 — COMPTEUR.TOUS : 2 appareils au plus par code (§ 77, oui d'Ahmed)
- Compteur GRATUIT https://pass-compteur.clicvia.com (projets-ahmed : `outils communs/pass-compteur/`) appelé par le module commun (`PassCommun.compteur`, version 2026-12-15a) depuis le bloc « COMPTEUR.TOUS » de `assets/pass.js` : à l'activation d'un code (refusé = rien gardé, message « déjà utilisé sur 2 appareils » / « bloqué pour 7 jours ») et à chaque revérification (refusé / bloqué = code effacé de l'appareil) ; Pass de 24 h compté par le réglage `compteur` de `pass-reglages.js`. Envoyé : début de l'empreinte du code + numéro d'appareil au hasard + formule. Panne = Pass ouvert. Module chargé à la demande sur les pages sans lui. CSP `connect-src` + `https://pass-compteur.clicvia.com` sur toutes les pages qui chargent pass.js (test). Ligne dans « Comment fonctionne le site ? ».

## 15/12/2026 — Relier les sites (LIENS.SITES) + nouveau modèle « Attestation de prise en charge (visa) »
- Nouveau modèle `attestation-de-prise-en-charge` (famille, FR + AR, ligne `AUTRE`, étape courte « Dossier de visa ») : un proche en Tunisie paie le voyage
  et le séjour d'un demandeur de visa. Sources : ambassades d'Italie et des États-Unis à Tunis (`ambassade_italie`, `ambassade_usa` : seules sources non .tn
  permises par le test). Légalisation « Si on vous la demande » + « À vérifier » (aucune liste officielle lue ne la rend obligatoire). N° de passeport facultatif.
- Encart `#annuaire` : 5e valeur d'une ligne de `ANNUAIRE` = adresse de la page arabe ; lignes vers Ma voiture (vente-voiture -> achat-vente/, vente-moto ->
  accueil, procuration-conduite-vehicule -> echeances/ ; arabe sous ar/) et Visa Tunisie (prise en charge, autorisation de voyage d'un mineur ; site en
  français seulement). Clics comptés `lien-site-voiture/<slug>`, `lien-site-visa/<slug>`. Note « Annuaire gratuit… » seulement s'il y a un vrai annuaire. Test dans test_site.mjs.

## 16/12/2026 — DOC.PROMESSE : nouveau grand contrat « Promesse de vente d'un bien immobilier » (« fais tes idées » d'Ahmed)
- `promesse-de-vente-immobiliere` (logement, `grand: true`, FR sous fr/ + AR à la racine, ligne `AUTRE`, encart « Faire relire » (`RELIRE`), 3 étapes courtes).
  Écrit d'après le COC LU le 16/12 (édition du ministère de la Justice, loi n° 2005-87) : art. 303-305 (arrhes), 450 (date certaine : légalisation,
  enregistrement), 576 (chose d'autrui : tous les propriétaires signent), 580 (vente parfaite dès l'accord sur la chose et le prix -> conseil « faire relire »),
  581 (vente d'immeuble : écrit ayant date certaine, recette des finances, règles des immeubles immatriculés) ; Code des droits réels (loi n° 2001-35 :
  art. 387 certificat de propriété). Sources affichées : `legislation`, `opf`, `finances`.
- Laissé « À vérifier » (non confirmé par un texte lu) : enregistrement obligatoire de la promesse et ses droits (nouvelle valeur `averifier` de `OUI`
  dans generer.mjs -> « Enregistrement : À vérifier »), qui peut rédiger l'acte définitif d'un bien immatriculé, droits de la vente définitive.
- Clauses « Arrhes » et « Crédit bancaire » seulement si remplies ; bien non immatriculé = acte de propriété du vendeur. Tests « promesse de vente » de
  test_site.mjs + 3 sabotages (`SABOTAGE=promesse`). llms.txt, plan du site, « Comment fonctionne le site ? » (grands contrats) à jour.
- Adresses : https://documents.clicvia.com/fr/promesse-de-vente-immobiliere/ (FR) et https://documents.clicvia.com/promesse-de-vente-immobiliere/ (AR)
  — à relier depuis l'Immobilier côté vendeur (travail de la session Immobilier).
- **Design system commun clicvia-ds (§ 91, lot 3, 17/12/2026)** : `assets/clicvia-ds/` = copie du module de projets-ahmed (JAMAIS modifiée ici :
  `python "outils communs/design-system/synchroniser.py" --site documents`). Gabarit generer.mjs + langues.mjs : `<html class="ds">`, module
  chargé juste avant style.css (même `?v=`, compté dans l'empreinte), police hébergée (Figtree d'abord en français, Noto Kufi Arabic préchargée
  sur les pages arabes), plus de Google Fonts (CSP `font-src 'self'`). Seule exception voulue : la feuille du document en arabe garde
  « Noto Naskh Arabic » SI le téléphone l'a (Android), sinon la police arabe commune — plus rien n'est téléchargé pour elle. Couleur du site =
  `--p` (bordeaux, clair en sombre) ; arrondis / ombres / polices = jetons `--ds-*` ; sélecteur de langue commun `.ds-langues` « Fr | ع »
  (page.js) ; pied `.ds-pied` signé Clicvia. Test « clicvia-ds (§ 91) » dans test_site.mjs.
- **30/12/2026 — page du Pass (§ 104)** : paragraphe sous le titre et titre de la carte retirés ; titre 2 lignes « Pass Journée » / « tous les documents pendant 24 heures » (`hero({ titre2 })`, `.titre-alerte`) ; description arabe propre donnée par `tete({ descAr })` -> `<meta name="description-ar">`, lue puis retirée par langues.mjs (sans paragraphe, la description arabe prenait une phrase du paiement).
- **30/12/2026 (capture d'Ahmed)** : « J'ai déjà un code » du haut de pass/ = UN seul, vrai bouton blanc bordé de bordeaux avec clé (`.lien-code-haut a`, 44 px), lisible sur la photo du bandeau (avant : texte rouge illisible).
