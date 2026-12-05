# 📚 CAP Études : toutes les matières de 6e en s'amusant

Application web d'apprentissage pour un élève de **6e** (programmes officiels du cycle 3) : **français**, **mathématiques**, **sciences et technologie**, **histoire-géographie** et **anglais**. Elle propose des leçons courtes et visuelles, des exercices variés **générés à l'infini**, de la progression façon jeu (XP, niveaux, badges, série de jours) et un retour toujours bienveillant.

## 🚀 Lancer l'application en local

Il faut **Node.js 18 ou plus récent**.

```bash
cd apprentissage-6e
npm install        # installe le SDK officiel Claude (seule dépendance)
npm start          # → http://127.0.0.1:3000
```

Sans clé API, tout fonctionne déjà avec le **moteur hors ligne**, qui génère des exercices à l'infini. La clé active en plus l'IA générative.

### Utiliser l'application sur une tablette (même Wi-Fi)

Dans `.env`, mettez `HOST=0.0.0.0`, relancez, puis ouvrez `http://<IP-de-l-ordinateur>:3000` sur la tablette.

## 📱 Installer sur iPhone / iPad

📷 **QR code** : `qr-code-cap-etudes.png` (affiche à imprimer) — il est aussi affiché dans l'espace Parents de l'application.

L'application est une **PWA** (application web installable) : elle s'installe depuis Safari, s'ouvre en plein écran et fonctionne **hors ligne**.

1. **Publier** : une fois cette branche fusionnée dans `main`, GitHub Pages la sert à l'adresse
   **https://garage-mecanique17.fr/apprentissage-6e/** (la page n'est pas indexée par Google : `noindex`).
2. **Installer** : sur l'iPhone, ouvrez cette adresse dans **Safari** → bouton **Partager** (carré avec flèche ⬆︎) → **« Sur l'écran d'accueil »** → **Ajouter**. L'icône « CAP Études » apparaît comme une vraie appli.
3. **Activer l'IA (facultatif)** : un administrateur ajoute la clé **uniquement côté serveur** : tableau de bord Supabase → *Edge Functions* → *Secrets* → `ANTHROPIC_API_KEY = sk-ant-…`. Les téléphones liés à l'espace parents utilisent alors l'IA via le relais sécurisé `m6-ai` (quota : 20 générations/heure, 80/jour par famille). **Aucune clé n'est jamais saisie ni stockée sur un téléphone.**

> La progression est stockée dans l'iPhone. Pensez à l'**exporter** de temps en temps (espace Parents) pour la sauvegarder.
> Après une mise à jour du code, lancez `npm run sw` : la version du cache est incrémentée et les appareils installés se mettent à jour.

## 👪 Application sœur « CAP Études · Parents »

Suivre l'enfant **depuis le téléphone du parent**, sans prendre le sien :
**https://garage-mecanique17.fr/apprentissage-6e/public/parents/** (QR code : `qr-code-parents.png`).

1. **Une seule fois, sur le téléphone de l'enfant** : 👪 Parents (code parent) → « 📡 Application parents » → saisir un **identifiant** (ex. votre e-mail) et un **mot de passe** → **👤 Créer / relier mon compte parent**.
2. **Sur le téléphone du parent** : ouvrez l'appli parents → **Se connecter** avec le même identifiant et mot de passe. Installez-la : Safari → Partager ⬆︎ → « Sur l'écran d'accueil » (icône verte « 6e Parents »).
3. Plusieurs enfants : reliez chaque téléphone d'enfant au même compte. L'autre parent se connecte avec les mêmes identifiants.
4. Autre méthode (sans compte) : QR code ou code famille de 20 caractères (« Autre méthode » dans les deux applis).
5. Mot de passe oublié : sur le téléphone de l'enfant, ressaisir l'identifiant avec un nouveau mot de passe → « Le remplacer ».

**Ce que voit le parent** : dernière activité, objectif du jour, exercices, réussite et temps (aujourd'hui, 7 et 30 jours), série de jours, mission de la semaine, points forts / à retravailler, conseils, maîtrise par matière et par chapitre, dernières séries, révisions en attente, diplômes, badges, rédactions (texte + retour). Alerte s'il n'y a pas eu d'entraînement depuis 2 jours. Plusieurs enfants possibles.

**Messages d'encouragement** : le parent envoie un mot (modèles prêts ou texte libre) → il s'affiche sur l'accueil de l'enfant (💌) → le parent voit « ✓ lu ».

**Fonctionnement et confidentialité**
- L'appli de l'enfant envoie un **résumé** (jamais la clé IA ni le code parent) quelques secondes après chaque activité, à l'ouverture et toutes les 5 minutes. Hors ligne, l'envoi reprend au retour du réseau.
- Stockage : table `m6_family` du projet Supabase existant (gratuit, déjà maintenu éveillé par `kronofit-keepalive.yml`). Le code n'est stocké qu'en **empreinte SHA-256** ; la table est fermée (RLS sans règle) et n'est accessible que par les fonctions `m6_push`, `m6_pull`, `m6_message`, `m6_unlink`, qui exigent le code. Schéma : `supabase/m6_parents.sql`.
- Compte parent : mot de passe chiffré (bcrypt), codes famille chiffrés avec le mot de passe, blocage 15 min après 10 essais ratés. Aucun e-mail n'est envoyé. **✂️ Délier** (appli enfant) efface les données en ligne.

## 🎓 v3 : du collège au lycée

| Domaine | Ce qui est en place | Fichiers |
|---|---|---|
| **Niveaux** | Choix de la classe **6e → Terminale** (collège / lycée) à l'accueil et dans « Matières ». Chaque matière affiche d'abord les chapitres de la classe de l'élève, puis « Révisions des classes précédentes » et « Pour aller plus loin ». Étiquette **Spécialité** au lycée. | `content/index.js` (`GRADES`), `app.js` |
| **Nouveaux chapitres (maths)** | 4e : puissances, calcul littéral et équations, Pythagore · 3e : fonctions linéaires et affines · 2nde : fonctions de référence · 1re spé : second degré, dérivation, suites · Tle spé : limites. Exercices générés à l'infini, **correction étape par étape**. | `content/college/`, `content/lycee/` |
| **Formules** | Formules LaTeX entre `$…$` rendues par **KaTeX** (MIT, inclus dans l'appli, chargé seulement quand une page contient des formules, hors ligne). | `ui/dom.js` (`md`), `vendor/katex/` |
| **Audio gratuit** | Web Speech API du navigateur. **Normalisation phonétique** : `$x^2$` → « x au carré », `$\frac{a}{b}$` → « a sur b », `$\sqrt{x}$` → « racine carrée de x », `$f'(x)$` → « f prime de x », limites, indices, inégalités… Découpage en phrases courtes. Mini-lecteur : pause, reprise, arrêt, vitesse **0,8× · 1× · 1,25×**, choix de la voix française (espace parents). Boutons « Écouter » sur la leçon, l'énoncé et la correction. | `core/speech.js`, `ui/speech-player.js` |
| **Graphe de connaissances** | « Carte des notions » : chaque chapitre a une classe et des **prérequis** ; colonnes de la 6e à la Terminale, flèches = prérequis, couleurs = statut (verrouillé / disponible / en cours / maîtrisé), surlignage des liens au survol ou au clavier, prochaines étapes conseillées, liste textuelle pour lecteurs d'écran. SVG natif, sans bibliothèque. | `core/graph.js`, `ui/graph-view.js`, `content/graph-meta.js` |
| **Série + gels** | Les **gels de série** 🧊 (3 max) protègent les jours oubliés ; gagnés avec les quêtes (les 3 quêtes du jour réussies = +1, certaines quêtes de la semaine = +1). | `core/rewards.js` |
| **Quêtes** | 3 quêtes du jour + 2 de la semaine, tirées au sort (les mêmes toute la journée) : « Réussir 3 exercices de maths sans erreur », « Écouter 2 explications audio », « Jouer au défi du jour »… Récompenses : XP, pièces, gels. | `core/rewards.js`, `ui/engage.js` |
| **Boutique d'avatar** | 100 % gratuite : les **pièces** 🪙 se gagnent en révisant (bonnes réponses, séries, défi du jour, quêtes). Accessoires, tenues, avatars, badges, titres, **thèmes visuels** (contrastes AA vérifiés). Les élèves existants gardent tout ce qu'ils avaient débloqué et reçoivent un cadeau de bienvenue. | `core/rewards.js` (`SHOP`), `ui/engage.js` |
| **Ligues** | Ligue hebdomadaire Bronze → Diamant : 9 adversaires **simulés** (aucune donnée partagée) dont le score avance au fil de la semaine ; les 3 premiers montent, les 3 derniers descendent. | `core/rewards.js`, `#/ligue` |
| **Typage** | Modèle de données TypeScript (`public/js/types.d.ts`) ; les modules du cœur marqués `// @ts-check` sont vérifiés par `npm run typecheck` (l'appli reste du JavaScript sans compilation). | `types.d.ts`, `tsconfig.json` |
| **Données** | Schéma v3 avec migration automatique (classe, pièces, inventaire, avatar, quêtes, ligue, gels). | `core/state.js` |

**Ajouter un chapitre** : créer un fichier dans `content/college/` ou `content/lycee/` avec `grade`, `track` (`tronc-commun` / `specialite`) et `prerequisites`, l'importer dans `content/index.js`, puis `npm run sw` et `npm test`.

## 🎨 Icônes 3D et charte graphique

- **36 icônes 3D** (livre, crayon, équerre et compas, microscope, globe, fiole, ADN, trophées…) détourées sur fond transparent : `public/img/icons3d/*.webp` (192 px, environ 320 Ko au total, disponibles hors ligne).
- `public/js/ui/icons3d.js` : catalogue, correspondance **emoji → icône** (matières, chapitres, accueil, jeux, succès, barre d'onglets, carte des notions) et `ico()` qui affiche l'icône 3D, avec retour automatique à l'emoji si l'image ne charge pas.
- **Charte personnalisable** (Parents → *Charte graphique : icônes*) :
  - *3D sur pastille* : la pastille prend la couleur de la matière ou du thème (boutique, mode sombre) ;
  - *3D seule* ;
  - *Emojis*.
- **Modules IA** : choix de l'icône à la création (ou *Auto* selon la matière), modifiable ensuite depuis la page du module.
- Pour ajouter une icône : déposer `ma-cle.webp` dans `img/icons3d/`, l'ajouter à `ICONS` (et si besoin à `BY_EMOJI`), puis lancer `npm run sw`.

## 🧑‍🚀 Avatars (élève et parent)

- **Images** : `public/assets/avatars/<catégorie>/<id>.webp` (portraits carrés de 192 px, disponibles hors ligne). Il y a 7 catégories : `portraits`, `animaux`, `super-heros`, `football`, `histoire-sciences`, `concepts`, `pop-culture`.
- **Index** : `public/js/content/avatars.js`, typé par `Avatar` dans `types.d.ts`. Chaque avatar a `id`, `label`, `category`, `src` et `roles` (`eleve` et/ou `parent`, pour la mise en avant).
  - Pour **ajouter** un avatar : déposer l'image dans le bon dossier, ajouter une ligne dans `DATA`, puis lancer `npm run sw`.
  - Pour **remplacer** une image : écraser le fichier en gardant le même nom.
- **Enregistrement** : `p:<id>` dans le profil. Les emojis historiques restent acceptés. Toute valeur inconnue revient à l'avatar par défaut : renard pour l'élève, hibou pour le parent.
- **Composant** `public/js/ui/avatar-picker.js` :
  - `avatarField()` : aperçu de l'avatar et bouton « Changer d'avatar » ;
  - `openAvatarModal()` : modale `<dialog>` avec l'onglet ⭐ *Suggestions* selon le rôle, *Tous*, les onglets par catégorie et une recherche. L'avatar choisi s'affiche en aperçu, puis on clique sur *Valider* ou *Annuler*. Les images ont une taille fixe et un chargement différé (`loading="lazy"`).
- **Où choisir** :
  - à l'**inscription** de l'élève (avatar par défaut déjà attribué) et dans **Mon profil** (`#/profil`) ;
  - côté **Parents**, à la première connexion, dans ⚙️ Réglages ou en touchant l'avatar de l'en-tête. Ce choix est enregistré sur l'appareil.

## 🧑‍🎨 Créateur d'avatar (élèves)

- Page **`#/avatar`**, accessible depuis Mon profil, la boutique et la fenêtre de choix d'avatar.
- **Traits gratuits et variés**, pour que chaque élève puisse se représenter :
  - 12 teints, 5 formes de visage, 5 formes d'yeux, 7 couleurs d'yeux, sourcils, nez et bouches variés ;
  - 17 coiffures : afro, macarons, tresses, locs, nattes collées, crépus, bouclés, lisses, chignon… ;
  - couleurs de cheveux naturelles, barbes, taches de rousseur, grain de beauté, vitiligo, fossettes ;
  - **foulard (hijab) et turban gratuits**.
- **Équipements payants en pièces** (gagnées en révisant), certains réservés à un niveau minimum : tenues (veste en jean, maillot, blouson, blouse de labo, costume, kimono, combinaison spatiale, armure néon, cape), lunettes, couvre-chefs, bijoux, décors, couleurs de cheveux fantaisie. On peut tout essayer avant d'acheter. Le panier affiche le total, et l'achat se fait en une fois au moment d'enregistrer.
- **Rendu** : `ui/avatar-render.js` dessine un portrait SVG « jeu vidéo » (dégradés, reflets, ombres portées) sans image externe. Il fonctionne hors ligne.
- **Enregistrement** : la configuration est stockée dans `state.avatarConfig` et l'avatar du profil devient un code compact `c:` suivi de 18 caractères (un par réglage). Ce code suffit à redessiner l'avatar partout : en-tête, ligues, appli Parents. Les achats sont ajoutés à `state.inventory` (`ab-<réglage>-<option>`).
- Le catalogue est dans `content/avatar-builder.js` (module pur et testé). Pour ajouter une option, l'ajouter **à la fin** de sa liste, pour ne pas changer les codes déjà enregistrés.

## 🤝 Civisme, jetons et distinctions

- **Matière Civisme** (`public/js/content/civisme/`) : 6 modules répartis de la 6e à la 3e. Chacun propose une leçon, des mises en situation réalistes et bienveillantes (`situation.js`), des vrai/faux justifiés, des remises en ordre et des tris.
  1. Les règles de l'école (règlement intérieur, droits et devoirs, réparation)
  2. Les valeurs de la République (devise, symboles, laïcité, neutralité, respect mutuel)
  3. Respecter les différences (préjugés, humour ou moquerie, discriminations, Défenseur des droits)
  4. Non au harcèlement (témoins, bons réflexes, **3018**, **119**)
  5. Bien vivre avec les autres (adultes, camarades, messages en « je », médiation)
  6. Citoyen numérique (droit à l'image, données personnelles, vérifier une information)
- **Jetons** (`public/js/core/wallet.js`, module pur) : toutes les règles de gain sont réunies dans `COIN_RULES`. Un module de Civisme est validé avec **80 %** de réussite sur au moins 5 questions : **+25** pièces la première fois, +5 ensuite. Chaque mise en situation réussie du premier coup rapporte **+3**. **Aucun argent réel, aucun achat intégré, aucun échange entre élèves.**
- **Distinctions** (badges) : *Citoyen en herbe*, *Bons réflexes*, *Médiateur* et *Ambassadeur du respect*. Les deux dernières débloquent des objets d'avatar **qui ne s'achètent pas** : le *Ruban du respect* et le décor *Fresque du vivre-ensemble* (`BADGE_ITEMS` dans `avatar-builder.js`).
- **Avatar 3D** (`public/js/ui/avatar3d.js`) : point d'entrée unique avec des moteurs de rendu enregistrables. Le moteur SVG actuel ajoute un relief interactif (inclinaison et reflet). Les emplacements des futurs modèles `.glb` sont décrits dans `public/assets/avatar3d/manifest.json` et son README.
- **Données sobres** : sont enregistrés le prénom ou un pseudo, la classe, l'avatar (code compact), les pièces, l'inventaire, la progression et les identifiants des modules validés. Rien d'autre : pas de nom de famille, d'adresse, de photo, de date de naissance, ni de texte libre en Civisme. Tout reste sur l'appareil. Seul un résumé de progression est envoyé à l'appli Parents si elle est reliée. Le détail est affiché à l'élève dans « Mon profil → Mes données ».

## 🕹️ Arcade des matières (mini-jeux, de la 6e à la Terminale)

- Accessible depuis l'**onglet Jeux** (carte en tête), l'**accueil** (« Arcade des matières ») et l'adresse `#/arcade`. On peut filtrer par matière ou jouer à toutes. Les jeux s'appuient sur les générateurs d'exercices de **toutes les matières**, Civisme compris.
- **Collège** (formats dynamiques) :
  - ⚡ **Quiz éclair** : 60 s, combos ×2 et ×3 ;
  - 🗂️ **Tri express** : vrai/faux et « dans la catégorie ou non », une erreur coûte 3 s.
- **Lycée** (problèmes et analyse) :
  - 🔐 **Escape game** : 3 salles de plus en plus difficiles, 3 vies, tous les types d'exercices ;
  - 🔎 **Détective de l'erreur** : juger la réponse d'un élève, puis la corriger ;
  - 📈 **Labo des courbes** : simulation sur la forme canonique a(x − α)² + β.
- Tous les jeux restent ouverts à tous. Ceux de son cycle sont mis en avant.
- **Difficulté adaptative** :
  - le niveau de départ dépend de la maîtrise des chapitres joués (au moins 2 au lycée pour les jeux d'analyse) ;
  - en cours de partie, le niveau monte ou descend selon les réponses (`core/adaptive.js`) ;
  - les chapitres sont pris dans la classe de l'élève et les deux précédentes, avec une priorité à sa classe.
- **Suivi de progression** : chaque réponse passe par `recordAnswer(…, source: 'arcade')` (maîtrise, « À revoir », journal, résumé parents).
- **Récompenses** : à la fin de la partie, des **pièces** (plafonnées par partie, bonus de niveau), de l'XP, des records et **6 badges** : Réflexe éclair, Maître du tri, Évadé du labo, Fin limier, As des courbes, Pilier de l'arcade.
- **Code** :
  - `core/arcade.js` (pur et testé) : catalogue, sélection des chapitres, niveau de départ, récompenses, paraboles ;
  - `ui/arcade.js` : les écrans ;
  - `state.finishArcade` : fin de partie.

## 🎓 Lycée : physique-chimie, SVT, histoire

| Matière | 2nde | 1re | Terminale |
|---|---|---|---|
| ⚗️ **Physique-chimie** | L’atome et la mole ; Mouvement et forces | L’énergie mécanique | Lois de Newton et chute libre (spécialité) |
| 🧬 **SVT** | La cellule, unité du vivant ; Biodiversité et évolution | ADN, réplication et mutations (spécialité) | Méiose et brassage génétique (spécialité) |
| 🏛️ **Histoire** | Renaissance et grandes découvertes | La Révolution française et l’Empire ; La Première Guerre mondiale | La Seconde Guerre mondiale ; La guerre froide |

- Les fichiers sont dans `public/js/content/lycee/{physique,svt,histoire}/`. Les outils communs sont dans `lycee/outils.js` : calcul à une case numérique, générateur de dates (« En quelle année… ? ») et de frises chronologiques.
- **Exercices de calcul générés à l’infini** :
  - physique-chimie : N = A − Z, n = m/M, v = d/t, P = mg, ½mv², mgh, conservation de l’énergie, P = E/t, ΣF = ma, chute libre ;
  - SVT : brin d’ADN complémentaire, règle A = T et C = G, nombre de chromosomes d’un gamète, combinaisons 2ⁿ, taille réelle au microscope.
- Les tests vérifient l’exactitude des réponses générées. Ils ont permis de corriger un arrondi caché (0,25 mol de NaCl).
- Ces chapitres apparaissent dans la carte des notions, avec leurs prérequis du collège, dans l’arcade des matières et dans le suivi parents.

## 🔀 Variété des questions (anti-répétition)

- **`core/variety.js`** :
  - `topicKey` est une empreinte de la question **indépendante de l’ordre des choix**. Avant, une même question aux réponses mélangées passait pour nouvelle.
  - La mémoire garde les 80 dernières questions vues par chapitre et **reste sur l’appareil d’une séance à l’autre** (`app6e.vus.v1` : des empreintes seulement, aucune donnée personnelle).
  - `pickFresh` choisit une question **jamais vue**, ou à défaut la **plus anciennement vue**.
- **Utilisation** : séries, défis chronométrés, exercice suivant adaptatif et **arcade**, qui partagent la même mémoire. Il n’y a jamais deux fois la même question dans une série ou une partie.
- **Banques** (`content/bank.js`) : tirage en « sac ». Chaque question d’une banque sort une fois avant qu’une autre ne ressorte.
- **Contenu supplémentaire** (`content/banques-plus/`) : environ 10 questions de plus (QCM, vrai/faux, mises en situation) pour les 22 chapitres aux banques les plus courtes : Civisme, histoire-géographie et sciences du collège, SVT du lycée, géométrie.

## 🛡️ Architecture v2 : sécurité, résilience, synchronisation

| Domaine | Ce qui est en place | Fichiers |
|---|---|---|
| **Relais IA** | Le navigateur n'appelle jamais l'API Claude. Deux relais serveur : `server.js` (ordinateur) et l'Edge Function Supabase `m6-ai` (site publié). Clé API = variable d'environnement / secret serveur. Requêtes validées strictement (`validateRequest` : clés autorisées, types, tailles, mode), corps ≤ 32 Ko, `Content-Type` JSON, anti-pollution de prototype, contrôle d'origine, quota par IP (serveur) et par famille (relais), erreurs sans détail technique. L'ancienne clé « sur le téléphone » est supprimée automatiquement. | `lib/ai-core.js`, `public/js/core/ai-prompts.js`, `server.js`, `supabase/functions/m6-ai/index.ts` |
| **En-têtes** | CSP stricte (`script-src 'self'`), `nosniff`, `no-referrer`, `frame-ancestors 'none'`, Permissions-Policy ; CSP aussi en `<meta>` pour GitHub Pages. | `server.js`, `public/index.html`, `public/parents/index.html` |
| **État local** | Schéma versionné (v2) + migrations (`MIGRATIONS[v]`), normalisation (types, bornes, dédoublonnage) au chargement ET à l'import, badges dédupliqués (`addBadges`), copie de secours quotidienne (`.bak`) et **récupération automatique** si les données sont corrompues, gestion du stockage plein, `navigator.storage.persist()`. | `public/js/core/state.js` |
| **Import** | `validateImport` : taille ≤ 5 Mo, JSON sûr, application, version (refus des versions futures), types, puis migration + normalisation ; copie de secours avant remplacement. | `state.js` |
| **Moteur** | Sélection **équilibrée** des générateurs (les moins utilisés d'abord, écart ≤ 1), figures nettoyées par une liste blanche de champs (`sanitizeFigure`). | `generator.js`, `exercise.js` |
| **Synchro parents** | File d'attente **persistante** (`pending`), réessais à délai exponentiel (5 s → 10 min), envoi à la sortie de l'appli ; chaque envoi porte un **identifiant d'appareil + numéro de séquence** : le serveur ignore les envois périmés et garde un résumé par appareil ; l'appli parents les **fusionne** (activité additionnée, maîtrise de l'appareil le plus pratiqué, listes unies). | `family.js`, `merge.js`, migration `m6_v2_devices_ai_backups` |
| **Pédagogie** | Page **Ma progression** (activité 14 j, maîtrise par matière, erreurs fréquentes, défi du jour), **Leitner sur les erreurs** (revue J+1 puis J+3, priorité aux notions les plus ratées), **défi du jour** 60 s (mêmes questions toute la journée, bonus 1×/jour), **difficulté adaptative en temps réel** (2 réussites → niveau +1, erreur → niveau −1). | `ui/progression.js`, `state.js`, `adaptive.js`, `player.js` |
| **Accessibilité** | Contrastes AA vérifiés (≥ 4,5:1, clair et sombre), lien « Aller au contenu », focus placé sur le titre à chaque page, graphiques doublés d'un tableau pour lecteurs d'écran, zones `aria-live`, `forced-colors`, `prefers-reduced-motion`. | `styles.css`, `app.js` |
| **Résilience UI** | « Error boundary » : une vue qui plante affiche un écran de secours (progression intacte) ; erreurs non rattrapées journalisées (20 dernières, visibles dans l'espace parents → 🩺 État de l'application). | `app.js`, `core/errors.js` |
| **Sauvegardes** | Chiffrement **sur l'appareil** (AES-GCM 256, clé PBKDF2-SHA-256 210 000 itérations), envoi automatique quotidien (7 conservées), restauration avec la phrase secrète, fichier `.m6bak` pour iCloud Drive / Google Drive. Le serveur ne voit qu'un bloc illisible. | `core/backup.js` |

**Déployer le relais IA** : `git push`, puis `npm run edge` (épingle la fonction sur le commit courant), puis `supabase functions deploy m6-ai --no-verify-jwt`.

## 🔑 Configurer la clé API sur ordinateur (serveur Node)

1. Créez une clé sur <https://platform.claude.com/>, rubrique **API Keys**.
2. Copiez le modèle de configuration : `cp .env.example .env`
3. Ouvrez `.env` et collez la clé : `ANTHROPIC_API_KEY=sk-ant-...`
4. Relancez : `npm start`. Le terminal affiche `✨ Génération IA activée`.

| Variable | Rôle | Défaut |
|---|---|---|
| `ANTHROPIC_API_KEY` | Clé API Claude (reste sur le serveur, jamais envoyée au navigateur) | — |
| `AI_MODEL` | Modèle utilisé. Pour réduire les coûts : `claude-sonnet-5-5` ou `claude-haiku-5-5` | `claude-opus-5-5` |
| `AI_EFFORT` | `low` (rapide), `medium`, `high` | `low` |
| `AI_RATE_LIMIT_PER_HOUR` | Plafond de générations par heure (protection des coûts) | `60` |
| `PORT` / `HOST` | Adresse d'écoute | `3000` / `127.0.0.1` |

L'espace **Parents** de l'application indique si l'IA est active.

## 🧠 Fonctionnalités

**Navigation (pensée pour un enfant de 11 ans)** : une barre d'onglets en bas, avec 5 destinations nommées (🏠 Accueil · 📚 Matières · 🎮 Jeux · 🏆 Succès · 👪 Parents). Elle est masquée pendant une série d'exercices.
- **Accueil épuré** : salut et objectif du jour, un gros bouton « C'est parti ! » (l'exercice conseillé), la liste « À faire » (révision du jour, erreurs à corriger, mission de la semaine), puis les tuiles des matières.
- **Une page par matière** : les chapitres en lignes compactes rangés par thème, avec leur niveau (À découvrir, En progrès, Solide…).
- **Page chapitre** : un bouton « ▶️ M'entraîner » est disponible dès le haut de la leçon.

**Programme couvert (31 chapitres, 5 matières)**

*Français (12 chapitres)*

| Domaine | Chapitres |
|---|---|
| Grammaire | Nature des mots (8 classes) · Fonctions (sujet, COD, COI, attribut, CC de lieu, temps, manière) |
| Orthographe | Accords dans le GN (féminin, pluriels en -x/-aux) · Accord sujet-verbe (sujet inversé, éloigné, pronom écran) · Homophones (a/à, et/est, son/sont, on/ont, ou/où, ces/ses) · Dictées flash |
| Conjugaison | Présent · Imparfait et passé simple (et leur emploi dans le récit) · Futur simple |
| Vocabulaire | Champs lexicaux, familles de mots, préfixes, contraires, synonymes, nuances d'intensité |
| Lecture | Figures de style (comparaison, métaphore, personnification, énumération) · Compréhension de 3 textes originaux |

*Mathématiques (6 chapitres, entièrement générés par calcul, avec figures dessinées)*

| Domaine | Chapitres |
|---|---|
| Nombres et calculs | Nombres décimaux (rangs, comparer, ranger, encadrer, arrondir) · Calcul (mental, ×/÷ 10-100-1 000, division euclidienne, divisibilité, ordre de grandeur, parenthèses) · Fractions (lire sur une figure, égalités, simplifier, fraction d'une quantité, écriture décimale) · Proportionnalité (passage à l'unité, recettes, tableaux, pourcentages) |
| Grandeurs et mesures | Conversions (longueurs, masses, contenances), périmètres et aires (rectangle, carré, triangle rectangle), durées, cercle |
| Espace et géométrie | Angles (nature, estimation), droites parallèles/perpendiculaires, triangles et quadrilatères particuliers, symétrie axiale |

*Sciences et technologie (5 chapitres)* : la matière et ses états · les sources d'énergie · le vivant et sa diversité · la Terre dans l'Univers · objets techniques et électricité.

*Histoire-géographie (5 chapitres)* : les débuts de l'humanité (Préhistoire, Néolithique) · Grecs, Romains et Hébreux (cités, démocratie, récits fondateurs, monothéisme) · l'Empire romain · mes repères dans le monde (continents, océans, France) · habiter le monde (métropoles, faible densité, littoraux).

*Anglais (3 chapitres, avec écoute grâce à la voix anglaise du navigateur)* : vocabulaire (couleurs, animaux, famille, école, nourriture, corps) · nombres, jours, mois et heure · grammaire (be, have got, présent simple, don't/doesn't, there is/are, questions, pluriels).

### 🚀 Pour progresser et rester motivé

- **📅 Révisions espacées** : après chaque série, le chapitre est replanifié (1, 3, 7, 14, 30, 60 jours selon la réussite). La carte « Ta révision du jour » propose une courte série mêlant les chapitres à revoir.
- **🗓️ Mission de la semaine** : une mission différente chaque lundi (ex. « Termine 3 séries de maths »), +60 points et un badge.
- **🧑‍🤝‍🧑 Défis entre amis** : après un défi de 60 s ou un match de 90 s, bouton « Défier un ami » (partage d'un lien) ; l'ami voit le score à battre.
- **🎨 Vestiaire** (page Succès) : avatars spéciaux et maillots/couleurs débloqués avec les points, nom du club.
- **🎙️ Lecture à voix haute** : bouton 🔊 sur chaque exercice et « Écouter la leçon » ; lecture automatique activable dans l'espace parents.
- **✍️ Atelier d'écriture** : sujets de rédaction ; retour bienveillant de l'IA (points forts, 2 pistes, corrections expliquées), ou relecture automatique sans IA.
- **🎓 Brevets** : 10 questions par chapitre, 8/10 pour obtenir un **diplôme** imprimable ou enregistrable en PDF (mention Assez bien / Bien / Très bien).

### 🎮 Jeux (menu « Jeux »)

- **🔤 Pendu** (mot + définition), **✏️ Mots croisés** (nouvelle grille à chaque partie), **🧠 Memory** (mot ↔ définition) — par matière, avec une banque de mots par matière.
- **✖️ Course aux tables** : 60 secondes, pavé numérique, record par table.
- **🗺️ Carte interactive** (données Natural Earth, domaine public, intégrées : fonctionne hors ligne) : continents, océans, pays, fleuves, villes, montagnes et mers de France. Pour régénérer : `tools/make-map.mjs`.
- **🃏 Flashcards** à boîtes de Leitner (les cartes mal connues reviennent plus souvent) : dates d'histoire, verbes irréguliers anglais et français, formules de maths, et un paquet par leçon.
- **☀️ Cahier de vacances** : 30 séances (révisions de 6e + jeu du jour, découverte de la 5e à partir du jour 16).

### 🎒 Aperçu de la 5e (5 chapitres)

Nombres relatifs · priorités opératoires et angles du triangle · passé composé (être/avoir, accord) · *past simple* (prétérit) · le Moyen Âge.

### 👪 Espace parents

- **🔒 Protégé par un code créé par la famille** à la première ouverture (modifiable dans l'espace parents ; seule son empreinte SHA-256 est stockée, jamais le code). C'est un verrou « anti-petites mains », pas une sécurité forte.
- **📊 Bilan de la semaine** : jours actifs, exercices, réussite, temps estimé, activité jour par jour et par matière, points forts, notions à retravailler, conseils ; impression/PDF et envoi par e-mail.

**Six types d'exercices**, avec des **figures** (angles, fractions, rectangles, triangles, cercles) et le **pavé numérique** pour les réponses en nombres (virgule ou point acceptés) : QCM, texte à trous (saisie libre avec clavier d'accents, ou liste de mots), remise en ordre, identification (clic sur les mots), vrai/faux avec justification, dictée lue par la synthèse vocale du navigateur.

**Pédagogie bienveillante**
- Après une première erreur, l'élève reçoit un **indice** et peut réessayer (une mini-relance). Un message signale quand seuls les accents sont faux.
- Après la deuxième erreur, l'application montre la bonne réponse et explique **pourquoi**. L'exercice part dans « **À revoir** ».
- On gagne toujours des XP, même en se trompant (XP d'effort).
- La difficulté s'adapte toute seule : niveau facile, moyen ou difficile selon la maîtrise de chaque notion.

**Jeu** : XP, 8 niveaux à titre, 20 badges, série de jours 🔥, objectif quotidien 🎯, bonus de combo et de série parfaite, confettis, et **⚡ défis de 60 secondes** (record personnel par chapitre ; le chrono se met en pause pendant la lecture des corrections).

**Génération illimitée**
1. **Moteur local paramétrable** (hors ligne) : il combine un moteur de conjugaison complet (1er et 2e groupes, -ger/-cer, 10 verbes irréguliers × 4 temps), des lexiques et des corpus de phrases annotées. Il produit plusieurs milliers d'exercices distincts.
2. **Moteur IA** (avec clé), qui propose :
   - des séries **inédites** sur n'importe quel chapitre ;
   - des **séries ciblées sur les erreurs** de l'élève (à partir des notions ratées) ;
   - de **nouveaux textes de lecture** avec leurs questions ;
   - de **nouvelles dictées** ;
   - dans l'**Atelier IA**, des **modules complets** (fiche de leçon et exercices) sur n'importe quelle demande, y compris dans d'autres matières : maths, histoire-géo, sciences, anglais, EMC.

   Les réponses de l'IA sont forcées en JSON (structured outputs), **validées** côté serveur puis côté client, et mises en **réserve locale** pour être rejouées hors ligne.

**Sauvegarde** : la progression est stockée dans le navigateur (`localStorage`) : profil, XP, maîtrise par notion, erreurs à revoir, modules créés, réserve d'exercices IA. L'espace Parents permet l'**export et l'import en JSON** (sauvegarde, changement d'appareil).

## 🏗️ Architecture

```
apprentissage-6e/
├── index.html                 # redirection vers public/ (adresse courte sur GitHub Pages)
├── server.js                  # Node.js : fichiers statiques + /api/health + /api/generate (proxy Claude)
├── .env.example               # configuration (clé API, modèle…)
├── public/
│   ├── index.html
│   ├── manifest.webmanifest   # PWA : nom, icônes, plein écran
│   ├── sw.js                  # service worker : fonctionnement hors ligne
│   ├── icons/                 # icônes (dont apple-touch-icon pour iPhone)
│   ├── parents/               # appli sœur « CAP Études · Parents » (PWA séparée : index, app.js, sw.js, icônes)
│   ├── css/styles.css         # interface responsive, thème clair/sombre, zones sûres iPhone
│   └── js/
│       ├── app.js             # routeur (#/…) et vues : accueil, leçon, atelier IA, parents…
│       ├── ui/
│       │   ├── dom.js         # mini-outils DOM sûrs (aucune injection HTML)
│       │   ├── figure.js      # dessin SVG des figures (angles, fractions, rectangles…)
│       │   └── player.js      # lecteur de séries : 6 types, 2 essais, indices, fin de série
│       ├── core/
│       │   ├── exercise.js    # schéma, validation et correction des exercices (partagé avec le serveur)
│       │   ├── state.js       # progression, XP, série, maîtrise, « À revoir », export/import
│       │   ├── gamification.js# niveaux, badges, messages d'encouragement
│       │   ├── generator.js   # moteur local + appel IA (serveur ou clé sur l'appareil) + réserve
│       │   ├── ai-prompts.js  # consignes + schémas JSON de l'IA (partagé serveur / navigateur)
│       │   └── utils.js
│       └── content/
│           ├── index.js       # registre des matières et chapitres
│           ├── bank.js        # transforme des banques de questions en exercices variés
│           ├── francais/      # 1 fichier par chapitre : leçon + générateurs paramétrables
│           ├── maths/         # générateurs numériques (infinis) + figures
│           ├── histoire-geo/  # banques de questions (histoire, géographie)
│           ├── anglais/       # lexique, grammaire, nombres (avec écoute)
│           └── sciences/      # banques de questions vérifiées
└── tests/
    ├── content.test.js        # 10 800 exercices générés et vérifiés (npm test)
    └── mock-claude.js         # faux serveur API pour tester la chaîne IA sans clé
```

**Choix techniques**
- **Zéro build** : HTML, CSS et JavaScript en modules ES natifs. Rien à compiler, facile à maintenir et à héberger.
- **Clé API côté serveur uniquement**. Le serveur ajoute aussi un plafond horaire, une limite de taille des requêtes et un nettoyage des entrées.
- **Un seul format d'exercice** pour le moteur local, l'IA et les modules. Le validateur (`core/exercise.js`) est commun au navigateur et au serveur.
- **Deux modes IA** : via le serveur Node (la clé reste sur l'ordinateur) ou, en site statique (GitHub Pages / iPhone), avec une clé enregistrée sur l'appareil qui appelle l'API Claude directement. Sans clé, le moteur hors ligne reste illimité.

## ➕ Ajouter du contenu

Un chapitre est un objet avec `lesson` et une liste de `generators(rng, niveau) → exercice`. Pour ajouter une notion :
1. créez `public/js/content/francais/ma-notion.js` en vous inspirant d'un chapitre existant ;
2. déclarez-le dans `public/js/content/index.js` ;
3. lancez `npm run sw` (met à jour la liste des fichiers hors ligne) puis `npm test` : chaque générateur est vérifié automatiquement.

Pour une **autre matière** (histoire-géo, anglais…), créez un dossier `content/<matière>/` et ajoutez une entrée dans `SUBJECTS` (voir `maths/` et `sciences/`). On peut aussi passer simplement par l'Atelier IA.

## ✅ Tests

```bash
npm test                         # génère et corrige 27 900 exercices (31 chapitres, 3 niveaux)
node tests/mock-claude.js &      # faux serveur API sur le port 3999
ANTHROPIC_API_KEY=test ANTHROPIC_BASE_URL=http://127.0.0.1:3999 npm start   # chaîne IA complète, sans coût
```

## 💡 Évolutions possibles
- Mode « défi chronométré » et duel entre frères et sœurs.
- Notifications push sur le téléphone du parent (fin de séance, diplôme obtenu).
- Objectifs fixés par le parent (ex. 3 séances par semaine) avec récompense.
- Rapport hebdomadaire envoyé aux parents par e-mail.

## Objectif du jour : 8/20 minimum par matière

L’objectif du jour est atteint quand l’élève a gagné **60 XP** ET a **au moins 8/20 de moyenne dans chaque matière travaillée** dans la journée (`public/js/core/daily-goal.js`, module pur testé).
Barème par réponse : juste du 1er coup = 20, juste au 2e essai = 12, fausse = 0 (jusqu’à 6 si partiellement juste).
Si une matière est sous 8/20, un bandeau ⚠️ (accueil + fin de série) indique **la ou les matières à retravailler** avec leur moyenne du jour ; l’appli parents l’affiche aussi.

## Culture générale, physique-chimie et SVT

- **Culture générale** (`content/culture/`) : 6 chapitres (le monde, la France, arts et lettres, inventions et découvertes, sport, nature et corps humain).
- **Physique-chimie** et **SVT** couvrent désormais la **6e → Terminale** (`content/pc/`, `content/svt/` pour le collège et les compléments, `content/lycee/` pour le reste) : 12 chapitres chacune.

## Exigence relevée (toutes les matières)

- Niveau de départ « Moyen » (au lieu de « Facile ») ; « Difficile » dès 50 % de maîtrise.
- En cours de série : on monte après 2 réussites du premier coup ; on ne redescend qu’après 2 erreurs (ou 3 réussites au 2e essai).
- Les séries tirent plus souvent des questions au-dessus du niveau cible ; au niveau Difficile, les questions faciles sont mises de côté au profit des questions de niveau 2 et 3.
- `content/banques-plus/expert.js` : plus de 70 chapitres reçoivent des questions « expert » (niveaux 2-3).
- `content/banques-plus/physique-chimie.js` : 12 chapitres de physique-chimie enrichis (méthodes rédigées, pièges, ~120 questions, ~30 calculs à valeurs aléatoires).
