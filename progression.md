# 📓 Journal de progression — Phase 2

**État arrêté à la Session 163 · 1er décembre 2026 · ~473h de formation (estimé)**

> ⚖️ **Temporalité** : le §7 des instructions porte la carte de niveau par domaine, **datée S163**. Ce journal ne la redouble pas — il la **corrige au fil des séances**. En cas de divergence, **la source la plus récente fait foi** : une entrée de session postérieure prime sur le §7, sans qu'il soit nécessaire de réécrire les instructions.

> **Documents de référence** — `Archive-progression-Phase2-quat.md` (S137→S163) · `Archive-progression-Phase2-ter.md` (S94→S141) · `Archive-progression-Phase2-bis.md` (S60→S93) · `Archive-progression-Phase2.md` (S36→S59) · `Archive-progression-Phase1.md` (S1→S35) · `dettes-apprentissage.md` (registre, actualisé S163) · `audit-exercices-types.md` (actualisé S163 ; partie A vérifiée, partie B non sourcée) · `Projets_realises.md` (à jour S163) · `revision.md` (mesures fin Phase 1).
> Les archives sont consultables directement : pour tout détail sur une séance ou une notion antérieure à la S162, aller les lire plutôt que reconstruire de mémoire.
> *Compte d'heures : ~414h au 04/11 (S141) + ~59h calculées sur les durées notées de S142 à S163.*
> 📌 **Exception de chapitre : 2 séances gardées** (au lieu de 5).

---

## 🧭 Où on en est — Phase 2

**Séquence Phase 2** : React ✅ → TypeScript des props ✅ → React Router (mode Declarative) ✅ → bloc React complet ✅ → Todo List (Odin) ✅ → `class` / `this` ✅ → Library (Odin), JS pur ✅ → lecture des composants classes ✅ → event loop, récursion, container queries ✅ → **Next.js 🔜** → base de données + authentification → Zod + React Hook Form → shadcn/ui → **SaaS optique** → tests, puis déploiement (+ CI simple, Sentry) → Figma → Phase 3.

**🎯 Cap décidé (S119 bis)** : **fin de Phase 2 au 31 janvier 2027**, puis Phase 3 allégée (une fonctionnalité IA greffée sur le SaaS). Pas de retard réel : le planning d'origine était ambitieux, aucun impératif de délai. Critère de candidature : « compétent et confiant », à traduire en conditions concrètes en fin de Phase 2. *Avec Next.js qui s'ouvre début décembre, la date est à reconsidérer en fin de bloc base de données + authentification.*

### 🏁 Bilan de fin du front-end (S1 → S163)

- **Socle** : HTML, CSS, Tailwind v4, JavaScript (DOM, async, classes, modèle d'exécution), Git + branches + PR.
- **React complet** : hooks de base, React Router, Context, hooks personnalisés, `useReducer`, mémoïsation, portails, ErrorBoundary, TypeScript des props et typage courant.
- **Projets canoniques** : Calculator · CV Application · Memory Card · Shopping Cart · Todo List (React + TS) · Library (JS pur + TS, CSS classique). Lighthouse accessibilité 100 sur les trois derniers.
- **Lire le code d'un autre** : composants classes React lus, traduits dans les deux sens, testés sur le dépôt d'Apheiro (bug réparé, revue de code rendue).
- **Registre des dettes** : 24 lignes, **plus aucune 🔴**. Les 🟠 restantes arriveront d'elles-mêmes (images et SEO avec Next.js, regex et impression avec le SaaS, debugger au prochain vrai bug, `for...in` en révision).
- **Ce qu'on emporte de chaud dans Next.js** : la raison de `memo`, un Provider qui ne lit pas son Context, `?.` masquant vs `!`, le bon étage d'un `flex`, `this.setState(maj, callback)`. Context, `useReducer` et mémoïsation y seront rares : **la rotation les entretient**.
- **Ressenti de Frédéric (S160)** : lecture de l'ancien React acquise mais « fébrile » ; impression que les hooks avancés « commencent à fuir ».

**Domaines verrouillés 🔒 (mode entretien, ne pas réenseigner)** : `useEffect` (S55) · socle fetch async/await (S90) · TS des props (S64) · React Router Declarative (cycles fermés S105-S110) · `useRef` (cycle fermé S108) · Context API + hook personnalisé (cycle fermé S131) · circuit `useReducer` + Context (S128-S130) · `<dialog>` (cycle fermé S143) · propagation des événements (cycle fermé S144) · `class` / `extends` / `super` (cycle fermé S146) · `bind` (cycle fermé S147).
⚠️ Le verrou porte sur le **mécanisme**, pas sur les APIs navigateur qu'on y branche — celles-là s'oublient. **Verrouillé ne veut pas dire infaillible** : un Provider qui lit son propre Context (S162) est une rechute sur un domaine verrouillé.

---

## 🔥 Dettes chaudes

_Ce ne sont plus des notions incomprises, mais des **règles sues qui ne se déclenchent pas au clavier**. Le remède est la pratique en contexte, pas le réenseignement._

**Réflexes non déclenchés à l'écriture**

- **`memo` : l'exception à « un composant se rend en entier »** 🔴 — juste à froid en S155, **rechute S163** (« les deux boutons se rendent, ils font partie de `Compteur` »). Confirmé seulement par l'observation. Geste : lire la balise de l'enfant `memo`, prop par prop, « même référence qu'au rendu précédent ? ».
- **Un Provider fabrique la valeur, il ne lit pas son propre Context** 🔴 — le Provider appelait le hook d'accès (S162). Réponse donnée : tableau canal / émetteur / poste.
- **`?.` qui masque un `null` vs `!` sur une garantie structurelle** 🟡 — rechutes S154, S156. `?.` légitime seulement quand l'absence est réelle et que « ne rien faire » est le bon comportement.
- **`flex-row` / `flex-col` sur l'élément qui dispose ses enfants** 🟡 — classe posée un étage trop haut (S163), corrigé seul.
- **Prop fonction : `fn` vs `fn()`, `() => fn` qui renvoie sans appeler** 🟡 — rechutes S145, S158.
- **`submit` écouté sur le `<form>`, pas sur le bouton** 🟡 — rechute S154 (un indice a suffi).
- **Déstructuration `[cle, valeur]` dans un `for...of`** 🟡 — sue, non déclenchée (S160).
- **Pas de classe Tailwind construite par morceaux** 🟡 — rechute S152 (table de classes complètes).

**Familles récurrentes à surveiller**

- **Assemblage de notions connues** — `try` / `catch` + validation + reconstruction dans un même bloc, sans modèle : bloqué (S156). Écrit seul le lendemain quand c'était découpé (S157). Une étape à la fois, sur son propre code.
- **Consigne lue trop vite** — `Map` (S153), `console.log("fin")` omis (S160), prédiction sautée. Pas un trou, une mesure perdue.
- **Console non vidée avant de lire un résultat** — faux constat en S163. Rappel à chaque test par la console.
- **Effort long sur une recherche** — au-delà de 15 min (MDN, doc), demander un indice (règle S149).

**Neuf, un seul passage — ne pas surévaluer**

- Event loop (tâches / microtâches) 🟢 · récursion 🟢 mécanisme / 🟡 arborescence · container queries 🟢 · `do...while` 🟢 compris / 🟡 syntaxe.
- `this.setState(maj, callback)` 🟡 · `defaultChecked` (non contrôlé) 🟡 · `setState(null)` 🟡 · cycle de vie fonction → classe 🟡.
- `:has()`, `[data-…]`, `attr()` (lecture) · `pointer-events` · `lastElementChild` · `<svg>` inline → `display: block` · `scroll-snap` (lecture).

---

## 🔁 Cycles de reprise ouverts

_Règle §6 : ouverte en N → rejouée en N+2 → puis en N+5. Une notion ouverte passe **avant** l'ouverture d'une nouvelle._

| Notion | Ouverte | Prochaine reprise | État |
|---|---|---|---|
| Event loop (ordre `setTimeout` / `.then` / `await`) | S162 | **N+2 ≈ S164**, puis N+5 ≈ S167 | 🟢 un passage |
| Container queries (`@container`, `@md:`) | S163 | **N+2 ≈ S165** · test 2 (`md:` sans `@`) non confirmé | 🟢 un passage |
| `memo` : raison du rendu bloqué | rechute S163 | **recroiser en priorité** (autre code, à froid) | 🔴 à froid |
| Provider / hook d'accès (qui fabrique, qui lit) | rechute S162 | **recroiser en priorité** | 🔴 |
| `this.setState(maj, callback)` | S159 | recroiser (lecture de code classe) | 🟡 |
| `data-*` + délégation | S155 | N+2 non joué → recroiser | 🟢 |
| Récursion | S162 | **plus tard** (demande de Frédéric) | 🟢 mécanisme |
| `date-fns` (`parseISO` avant toute échéance) | S149 | en contexte (SaaS) | 🟡 |
| Composants classes (lecture) | S158-S160 | entretien : une lecture ponctuelle en révision | 🟢 « fébrile » |

---

## 📋 File d'attente des notions repoussées

_Liste **complète**, triée par importance. Croisée avec `dettes-apprentissage.md` (S163)._

### 🔴 Groupe 1 — prérequis réels de la suite (à programmer)

- **Next.js** : version et procédure d'installation **à vérifier dans la doc officielle** (qualifier la source). Tutoriel officiel nextjs.org à vérifier comme projet d'ancrage (`audit-exercices-types.md`). Nouveau dépôt ou dossier : à décider ensemble.
- **Images responsives + SEO technique** — à greffer sur les premières séances Next.js (`<Image>`, Metadata). Dettes 🟠 du registre.
- **Debugger navigateur** — au prochain vrai bug de logique, avant la console. Dette 🟠 (type B depuis S163).
- **Exercices de typage TS réguliers** — demande explicite S86. Axe de travail continu, pas une dette.
- **Utility types au-delà des quatre** — décision S81/S86 : **en lecture uniquement**, avant la phase de candidature.

### 🟡 Groupe 2 — après Next.js / au moment du SaaS (ne pas encombrer l'ouverture de séance)

- Base de données (PostgreSQL / Prisma / Supabase) + authentification.
- Zod + React Hook Form · **regex** (validation par champ, dette 🟠) · shadcn/ui (prérequis acquis : Tailwind, `cn()`, tokens par rôle).
- **Calendrier** — demande explicite (S150-S152) : Calendar de shadcn/ui sur le SaaS (rendez-vous), à vérifier.
- **CSS d'impression** (devis, ordonnance) — dette 🟠.
- **Tests** (Vitest, React Testing Library, Playwright) — **avant le déploiement du SaaS**.
- **CI simple** (GitHub Actions : lint + typecheck + tests) + **Sentry** — au déploiement (décision S139).
- **React Compiler** — décision d'activation au moment du SaaS (v1.0 stable, supporté par Next.js 16, source vérifiée S129).
- **Figma** — en Phase 2, avant le passage en Phase 3.
- **`scroll-snap`** (glissement au doigt) — demande explicite S152, cours léger donné, à pratiquer plus tard.
- `IntersectionObserver` version React · `useErrorBoundary` · `peer` (Tailwind) · `@utility` (v4, non vérifié) · `for...in` (micro-tâche en révision).
- Lectures avant candidature : chaîne de prototypes, `call` / `apply`, `static`, generics avancés, BEM, render props.

### 🗑️ Item mort — à retirer

- Retirés lors de cette refonte car faits : Todo List, Library, traduction composant classe → hooks, event loop, récursion, `while` / `do...while`, container queries, dates (`date-fns`), `reduce` accumulateur objet.

---

## 🔄 Rotation de révision éclair active

Une révision éclair = **2 à 3 items, tous avec du code** (écrire 3 à 15 lignes · déboguer · prédire), ~15 min. Jamais sur le sujet du jour, **jamais la même question d'une séance à l'autre** (même notion, autre code). **Dire quand les items sont indépendants** (S157). Une réponse juste formulée avec ses mots est une réponse juste.
**Décision post-S140** : la rotation sert à **entretenir la mémoire dans le temps**, pas seulement à réparer des échecs. Les notions neuves y entrent quelques jours après leur ouverture.
**📏 Consigne de tirage (S159)** : piocher **aussi dans les notions anciennes**, non retravaillées depuis longtemps, pas seulement dans les rechutes de la veille. **Pendant Next.js** : au moins un item sur les hooks avancés à chaque révision, tant qu'ils ne reviennent pas en contexte.

**🔴 Priorité haute**
- `memo` / `useMemo` / `useCallback` : l'exception à « un composant se rend en entier » · objet littéral = nouvelle référence · objet fixe → constante hors composant (rechute S163)
- Context : un Provider fabrique, il ne lit pas · hook d'accès + garde + `throw` (rechute S162)
- `useReducer` : circuit complet, **à écrire** (reducer, union d'actions, `dispatch`, état initial)
- Event loop : prédire un ordre mêlant `setTimeout`, `.then` et `await` (cycle N+2)
- Container queries : `@md:` (conteneur) vs `md:` (écran) · `flex-*` sur l'élément qui dispose ses enfants (cycle N+2)
- `?.` masquant vs `!` sur garantie structurelle
- `this.setState(maj, callback)` vs `setX` + `useEffect`

**🟡 Priorité moyenne**
- ErrorBoundary : `onError` (plantage) / `onReset` (avant chaque essai) / `resetKeys` (essai automatique) · ne protège pas le code du parent
- `as Node` (type) vs `contains` (position) · `location.state` = objet transporté, typé `any`
- `useRef` valeur : critère « est-ce que je l'écris dans mon JSX ? » · `key` pour remonter un champ à `defaultValue`
- Formulaire : `submit` sur le `<form>` · type par défaut d'un `<button>` · conversions à la sortie de `FormData` (`String` / `Number` / `has`) · `defaultChecked` vs `checked`
- Composants classes : tiroirs `<Props, State>` · `setState` fusionne / `useState` remplace · `componentDidUpdate` + comparaison ↔ dépendances · un effet = une responsabilité · `setState(null)`
- Lecture de code : le sens d'une clé se lit là où on l'écrit · suivre une valeur dans des objets imbriqués · lire une pile d'erreur de bas en haut · terminal vs console du navigateur
- DOM vanilla : `data-*` / `dataset` · délégation (`e.target` + `instanceof`) · `change` vs `click` sur une case · `append` imbriqué / `textContent` efface les enfants · `lastElementChild` vs `lastChild` · `pointer-events: none` · fichier non importé = jamais exécuté
- Classes JS : `JSON.parse` perd les méthodes → reconstruire · paramètre optionnel + `??` · `find` (objet) vs `findIndex` (position) · une méthode agit sur l'objet qui la porte · `this.methode()` vs `super.methode()`
- Modules : import circulaire → paramètres · `import type` si le nom ne sert que de type, import normal pour `new`
- `try` / `catch` qui affecte une valeur dans chaque branche (à confirmer une fois)
- Déstructuration `[cle, valeur]` dans un `for...of` · `do...while` (au moins un tour, rien après le `while`)
- `.then` : place du `.catch` en bout de chaîne
- Dates : `parseISO` avant toute échéance · stocker brut / formater à l'affichage · mois à 0, `getDate` / `getDay`
- Tri à plusieurs critères (comparateur, stabilité) · table de traduction `Record` + crochets avec clé variable · `Record` : pourquoi l'annoter
- `@keyframes` + `--animate-*` + `motion-safe:` / `prefers-reduced-motion` (ressenti « fébrile ») · `opacity` de 0 à 1 · `ease-out` pour une entrée
- CSS classique : reset `margin: 0` vs `auto` · `:has()` / sélecteur d'attribut / `:nth-child` · noms de propriétés (`flex-shrink`, pas `shrink`)
- Tailwind : `@theme` (crée) vs `.dark` / `@layer theme` (change la valeur) · `inert` (attribut JS) vs `invisible` (classe, annulable par `md:`) · `overflow` sur un axe → l'autre passe en `auto` · `blur` vs `backdrop-blur` · `color-scheme` · `<label>` enveloppant vs `htmlFor` · pas de classe construite par morceaux
- Mise en page : `self-stretch` vs `w-full` avec marges · `min-h-screen` (plancher) vs `h-screen` + `min-h-0` + `overflow-y-auto` · bouton dans un bouton interdit

**🟢 Priorité basse (entretien)**
- **Notions anciennes à réveiller (consigne S159)** : closures et scope · `var` / `let` + boucle · coercion · `fetch` POST · `IntersectionObserver` · `sort()` non mutant · `Object.entries` · `switch` · `localStorage` + `JSON` · `<details>` / `<summary>` · Grid (`col-span`, `auto-rows`) · `position: fixed` + bloc conteneur · `@layer base` · inline vs block
- `Map` / `Set` (justes à froid S156 ; usage réel de `Map` encore abstrait) · `FormData` + `Object.fromEntries` (juste à froid S156, à confirmer une fois)
- `reduce` sous plusieurs formes (regroupement confirmé S153, S158) · `Object.assign` / `structuredClone`
- `bind` / champ en flèche dans une classe · `class` / `extends` (cycles fermés)
- `??` vs `||` · `setTimeout` / file d'attente · tri des dépendances (justes à froid S142, S147, S154)
- `createPortal` · `state` d'historique vs URL · `<dialog>` (`show()` vs `showModal()`, `::backdrop`, `m-auto`)
- `classList` = `DOMTokenList` · `className` / `classList.add` / `setAttribute("class")`
- Récursion : cas de base, ordre avant / après l'appel (**plus tard**, demande de Frédéric)
- Lecture ponctuelle d'un court composant classe (entretien de la lecture de l'ancien React)
- Positionnement, flex / grid, texte et image, accessibilité (`focus-visible`, `inert`), outils (`npm ci` vs `npm install`, peer dependency, `restore` / `revert`, dev vs build) : liste détaillée de la S141 dans l'archive

### Sortis de rotation (à surveiller, ne plus tirer)

`return` oublié / branche silencieuse · `return` seul sur sa ligne · `undefined` + nombre → `NaN` · argument manquant → `undefined` · `react` vs `react-dom` · `<Routes>` n'accepte que des `<Route>` · `.tsx` de composants n'exporte que des composants · `ring` vs `border` · vider l'état opposé dans `try` / `catch` · De Morgan · `toFixed` renvoie une chaîne · `e.key` vs `e.code` · élément toujours rendu pour l'animer · `focus-within` · chaînes truthy · coercion `+` et priorité des opérateurs · critère de nettoyage d'un effet · `setInterval` / `clearInterval` · `NavLink` / `end` · inline vs block · `position: fixed` · `slice` / `splice` · `rem` / `px` · échelle Tailwind · `fn` vs `fn()` (hors position inhabituelle) · flèche qui renvoie un objet `=> ({ })` · crochets avec variable / clé absente → `undefined` · `+` entre deux tableaux → chaîne · spread de tableau sur `undefined` · `!` assertion vs négation · `Array.isArray` / `every` · propagation · `group-open:`.

### 🚫 Interdit de tirage

Aucun. *(`reduce` accumulateur objet, interdit depuis S68, a été levé en S149 après un vrai chiffre à l'écran.)*

---

## ⚠️ Points de vigilance actifs

- **Écrire des consignes claires — toujours la récurrence n°1.** Format engagé (S137) : **livrable · résultat attendu à l'écran · tests**, rien d'autre. **Nommer l'outil ou la notion attendue** (S143, S148). Dire quand les items d'une révision sont indépendants (S157). Phrase à trous quand une consigne de rédaction est floue (S159).
- **Simple, synthétique, concis (S155).** Corrections de deux paragraphes maximum. Guider par questions, **ne donner le code que sur demande explicite**. « Version pro » ou « pourquoi c'est mieux » : 3-4 lignes d'abord (version pro · ce qu'elle apporte · pourquoi c'est utile · ce que ça change aujourd'hui), le détail s'il le demande (S145).
- **Partir de son code.** Quand il a déjà écrit une forme proche, montrer ses fichiers et ne changer qu'une chose (S151, S155). Un exemple entièrement déroulé avant un exercice de même taille (S159). En lecture de code, poser les deux endroits côte à côte (S160).
- **Observation dès que l'abstrait ne passe pas** — `key` (S148), `memo` (S163), récursion (S162). Ne pas réexpliquer trois fois par écrit.
- **Ne jamais donner un exercice sur un mécanisme non enseigné** — `parentNode` (S159), tiroirs `<Props, State>` (S158), `confirm()` (S161), factorielle (S162). Vérifier chaque notion d'un exercice **avant** de l'écrire.
- **Dosage.** Une notion par message, le problème avant le code (S154). Ne pas imposer une abstraction sans usage réel (S155). Un assemblage de notions connues se fait une étape à la fois (S156).
- **Mise en page** : chercher la solution CSS native avant le JS (S151) ; demander le comportement attendu au défilement et la chaîne des parents avant de proposer (S150).
- **Décisions de conception** : répondre par la norme pro quand il la demande (S144) ; poser les options en une fois et le laisser trancher (S147).
- **Pas de diagnostic sans la source.** Vider la console avant de lire un test. N'illustrer qu'avec une valeur vue à l'écran ou dans le code (S159).
- **Commencer par ce qui est réussi.** Un encouragement court sur un point réussi est attendu.
- **Il se sous-note** — recalibrer vers le haut quand la mesure dépasse l'auto-évaluation. **Symétrie** : un exercice réussi au prix d'un effort long est **fragile**.
- **Fatigue de fond.** Vérifier l'énergie **avant** de charger, caler le lourd (Next.js) sur les créneaux frais.

**Règles de travail** : à remonter dans les instructions du projet lors de la refonte S163 (§1, §6, §9). Après cette refonte, ne plus les chercher ailleurs.

**🎹 Raccourci en cours** : `Ctrl+Alt+↓` / `↑` (Add Cursor Below / Above), couplé à `Fin` / `Début` et `Ctrl+←` / `→` — adopté en S155, pas réutilisé depuis faute d'occasion. Actés depuis S141 : `Alt+Maj+M` (Emmet : Remove Tag, S146). Abandonné : `Alt+Maj+→` / `←` (Expand / Shrink Selection, S155).

---

## ➡️ Prochaine étape

1. **Ouverture** : énergie, puis révision éclair (event loop N+2 · `memo` à froid sur un autre code · une notion ancienne).
2. **Next.js** : version actuelle et procédure d'installation **lues dans la doc officielle** (source annoncée), puis installation. Dépôt : nouveau ou dans un existant, à décider ensemble.
3. **Container queries** N+2 ≈ S165 (+ test 2 non confirmé).
4. Les instructions du projet sont mises à jour (S163) : la carte §7 repart de là.

Vérifier l'énergie en ouverture.

---

---

# Sessions

## Session 162 — Révision Context / closure + event loop + point sur les dettes + récursion + `while` / `do...while`

**Durée** : ~2h15 (dimanche, 9h40-12h15). Énergie bonne. Pas d'arrêt net ; deux blocages levés en changeant d'angle (récursion, `do...while`).

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` — pas encore eu l'occasion, reconduit (« ça viendra »).

**Vérifié en ouverture** : `dist` est bien dans le `.gitignore` d'`odin-library` ✅.

---

### Révision éclair (2 items, indépendants)

- **Écrire — hook d'accès à un Context** 🟢 : `useContext` + garde + `throw` + `return`, juste. **Allé au-delà de la consigne** en écrivant le Provider → 🔴 **le Provider appelait `useMagasin()`** (lit le Context qu'il fournit → `null` → son propre `throw`). « Je me mélange les pinceaux » → **réponse demandée et donnée** : tableau canal / émetteur (fabrique + diffuse) / poste (lit), valeur du Provider tirée d'un `useState`, de props ou d'une constante.
- **Prédire — closure (`creerCompteur`)** 🟢 : `1 2 1 3`. Raison à préciser : ce n'est pas le nom qui sépare `a` et `b`, chaque appel crée sa propre variable `total`.

### Event loop — ouvert 🟢

- Partie 1 : une seule main · pile d'appels · le navigateur attend à côté · file des tâches · la boucle ne prend la suite que quand la pile est vide. **Prédiction `1 4 3 2` juste** ; précision : un callback entre dans la file quand son minuteur finit, pas dans l'ordre d'écriture.
- Partie 2 : file des microtâches (`.then`, suite après `await`) vidée entièrement avant chaque tâche · le code avant le premier `await` est synchrone · `Promise.resolve()` (expliqué à sa demande). Prédiction `1 2 3 4 5` juste (⚠️ mes numéros suivaient l'ordre de la réponse), puis **`fin prêt M2 T1 T2` juste sans indice**.
- Retenu par lui : direct → microtâches → tâches. Précisions données : les microtâches repassent entre deux tâches · `setTimeout` ordonnés par fin de minuteur. Lien React : tout ce qui suit un `await` dans un handler arrive plus tard.

### Point sur `dettes-apprentissage.md` (type A uniquement)

Fait à sa demande. Après cette séance : **plus aucune dette 🔴**. 🟠 restants : regex (SaaS) · images responsives et SEO (Next.js) · container queries (**mardi**) · CSS d'impression. Le reste est du 🔵, surtout en lecture.

### Récursion — ouverte 🟢

- Cours : cas de base + appel récursif sur un problème plus petit · pile d'appels · `RangeError: Maximum call stack size exceeded` sans cas de base · valeur renvoyée qui remonte (`somme`).
- 🔴 **Exercice factorielle : « très abstrait, je ne comprends pas ce que je fais »** → la factorielle (notion de maths non enseignée) s'empilait sur la récursion. **Ce qui a débloqué** : l'**observation** (« J'entre » / « Je ressors » dans la console, prédiction fausse), puis l'appel `a()` → `b()` qu'il connaît + déroulé décalé copie par copie (« chaque copie garde son `n` et attend celle du dessous »). « Cette fois j'ai compris. »
- **Exercice en deux étapes écrit seul** 🟢 : ordre décroissant, puis croissant en déplaçant **une seule ligne**, raison juste.
- Partie 2 en lecture : arborescence imbriquée (`afficher(rayon)`, cas de base implicite par le `forEach` d'un tableau vide, `repeat`) · top 3 des usages (arborescence + **composant React récursif**, objet / JSON imbriqué, arbre système / DOM). Liste imbriquée : la sous-liste va **dans** le `<li>`, compris.
- **Demande de Frédéric : la récursion entre en rotation, à reprendre plus tard.**

### `while` / `do...while` — soldé (« rien de compliqué »)

- `for` (nombre de tours connu) vs `while` (tant que) · boucle infinie · `while (true)` + `break` (son souvenir de Python) · `do...while` = au moins un tour.
- **Écrire `while`** 🟡 : résultat juste pour 230 €, mais `reste >= 0` (entre quand il reste 0 €) + `if` / `break` qui doublait la condition. Test « reste 0 » non joué (sa décision) ; correction donnée en une ligne.
- **Prédire `do...while`** 🟢 (après réflexion) : `do` affiché une fois, `while` jamais.
- **Écrire `do...while`** : consigne incomprise → reformulée (but en une phrase + deux gestes) · 🔴 **bloc `{ … }` placé après le `while`** (lu par JS comme un bloc isolé, exécuté une fois) → correction demandée et donnée.
- 🟡 → 🟢 **« je croyais que `do` s'exécute une seule fois »** → « **au moins** une fois », tableau tour par tour. Puis « alors quelle différence avec `while` ? » → **même exemple écrit avec `while`** (premier tirage obligatoire avant la boucle, ligne répétée). Reformulation juste de sa part.

---

**Niveaux** : hook d'accès à un Context 🟢 · Provider fabrique / ne lit pas 🔴 → donné · closure 🟢 · event loop (ordre direct → microtâches → tâches) 🟢 un passage · `Promise.resolve()` 🟢 compris · récursion : mécanisme 🟢 (compris par l'observation) / écriture simple 🟢 / arborescence 🟡 (lecture) · composant récursif 🟡 (lecture) · `while` 🟢 · `do...while` 🟢 compris / syntaxe 🟡 (rien après le `while`).

**🆕 Notions ouvertes ce jour** : event loop (tâches / microtâches) · `Promise.resolve()` · récursion · composant React récursif (lecture) · `while` / `do...while` · `repeat`.

**✅ Dettes soldées** : **event loop** et **récursion** (les deux derniers 🔴 du registre, ouverts) · **`while` / `do...while`**.

**⚠️ Mes erreurs**
1. **Factorielle donnée comme exercice de récursion** : notion de maths jamais enseignée, empilée sur la nouveauté (§9).

**🔄 Cycle de reprise** : event loop → N+2 ≈ S164 · récursion → plus tard (demande de Frédéric) · Provider / hook d'accès → recroiser.

**🔄 Rotation** : **entrent** — event loop : prédire un ordre mêlant `setTimeout`, `.then` et `await` (priorité haute) · récursion (cas de base, ordre avant / après l'appel ; plus tard) · un Provider fabrique la valeur, il ne lit pas son propre Context · `do...while` : au moins un tour, rien après le `while`. **Restent en priorité haute** — `memo` / `useMemo` / `useCallback` · Context + hook d'accès · `useReducer` (à écrire). **Consigne maintenue** : tirer aussi dans les notions anciennes.

**🗂️ Documents à mettre à jour (mardi)** : `dettes-apprentissage.md` (plus aucun 🔴 ; soldés depuis S141 : event loop, récursion, `while` / `do...while`, `reduce` accumulateur objet, dates via `date-fns`, classes, lecture des composants classes) · `Projets_realises_Frederic` (Todo List, Library, atelier Apheiro) · instructions du projet (§7 daté S141, règles S145 / S155 à remonter au §1, §4, §5, §11) · archivage de `progression.md` (S142 → S162).

**⏭️ Prochaine étape — mardi**
1. **Container queries** (dernier 🟠 CSS sans terrain prévu).
2. **Archivage de `progression.md` + mise à jour des instructions, du registre des dettes et des projets réalisés** : méthode à voir ensemble en ouverture.
3. Puis **Next.js** : version et procédure d'installation à vérifier dans la doc officielle.

## Session 163 — Révisions reducer / `memo` + container queries

**Durée** : ~45 min (mardi, en plusieurs fois, chrono en pause entre les reprises). Énergie bonne. Pas d'arrêt net.

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` — pas encore eu l'occasion, reconduit.

---

### Révision éclair (2 items, indépendants)

- **Écrire — reducer (`switch` + objet complet renvoyé)** 🟢 : juste du premier coup, `useReducer` branché avec l'état initial. Pas de `default` nécessaire (union couverte).
- **Prédire — `memo` + `useCallback`** 🔴 → 🟢 par l'observation : prédit « les deux boutons se rendent, ils font partie de `Compteur` » (la règle « un composant se rend en entier » sue, **l'exception `memo` non déclenchée**). Tableau donné (référence gardée par `useCallback` → bloqué / flèche recréée → rendu). Console non vidée → faux constat (« les deux se rendent ») → prop `nom` sur chaque bouton + console vidée → **confirmé à l'écran** : seul le 2ᵉ se rend.

### Container queries — ouvert 🟢

- Cours (source vérifiée : doc Tailwind + dépôt du plugin, natif depuis v4.0) : media query = écran / container query = conteneur parent · CSS natif (`container-type: inline-size` + `@container (min-width: …)`) puis Tailwind (`@container` sur le parent, `@md:` sur l'enfant, mobile first, `@max-md:`) · `md:` pour la mise en page de la page, `@md:` pour un composant réutilisé.
- **Exercice** : `CarteMonture` placée deux fois (large / étroite), largeur passée par la page (`className`, bonne idée). **Variante valable** : `@container` sur l'`<article>` lui-même, mise en page sur la `<div>` enfant. Erreur : `flex flex-col` **un étage trop haut** (sur l'`<article>`, pas sur l'élément qui dispose les enfants) → corrigé seul, fonctionne. Retouches signalées : `className: any` → `className?: string` · template literal → `cn()`. **Test 2 (`md:` sans `@`) : non confirmé.**

---

**Niveaux** : reducer 🟢 · `memo` (raison) 🔴 à froid → 🟢 observé · console vidée avant de lire 🟡 (rappel) · container queries 🟢 (un passage) · `flex-row` exige un parent `flex` (le bon étage) 🟡.

**🆕 Notions ouvertes ce jour** : container queries (`@container`, `@md:`, `@max-md:`, `container-type`).

**✅ Dettes soldées** : **container queries** (dernier 🟠 CSS sans terrain prévu).

**🔄 Cycle de reprise** : container queries → N+2 · `memo` → recroiser en priorité · event loop → N+2 ≈ S164.

**🔄 Rotation** : **entrent** — `@md:` (conteneur) vs `md:` (écran) · `flex-row` / `flex-col` sur l'élément qui dispose ses enfants. **Restent en priorité haute** — `memo` : l'exception à « un composant se rend en entier » (rechute) · event loop · Context (un Provider fabrique, ne lit pas).

**🗂️ Mises à jour faites (fin de S163, autre conversation)** : archive S137 → S163 créée · `dettes-apprentissage.md` · `Projets_realises.md` · `audit-exercices-types.md` · nouveau `progression.md` · instructions du projet (à suivre).

**⏭️ Prochaine étape**
1. **Next.js** : version et procédure d'installation à vérifier dans la doc officielle.
2. Révision éclair : event loop N+2 · `memo` à froid.

🆕 **Le chapitre front-end est terminé.** Tu peux créer une nouvelle conversation pour la suite : **Next.js**.

### Mise à jour du projet (fin de S163, ~1h15, autre conversation)

**Durée totale S163** : ~2h (45 min de révisions + container queries · 1h15 de mise à jour du projet).

- **Archive** : `Archive-progression-Phase2-quat.md` (S137 → S163) créée.
- **`dettes-apprentissage.md`** : 31 → 24 dettes, **plus aucune 🔴** (event loop, récursion, boucles, `reduce` accumulateur objet, dates, container queries soldés ; debugger en type B).
- **`Projets_realises.md`** (renommé) : Todo List, Library, composants classes, atelier Apheiro, socle JS S142 → S163.
- **`audit-exercices-types.md`** : Todo List et Library ✅ ; prochain ancrage = Next.js puis SaaS.
- **`progression.md`** : en-tête refondu pour le chapitre Next.js (bilan de fin du front-end, rotation et entretien détaillés), exception de chapitre : 2 séances gardées.
- **Instructions du projet** : carte §7 datée S163, règles de travail S142 → S163 remontées (§1, §6, §9), dépôts, outils et documents à jour. §10 inchangé.

**⏭️ Prochaine étape** : **Next.js**, nouvelle conversation.

<!-- Les nouvelles entrées de session commencent ici -->