# Guide de travail — Apprendre en faisant

## Rythme conseillé

Pour chaque chapitre, lire le **cours**, réaliser la **démonstration** puis tenter **les six TP dans l’ordre**. Ouvrir le corrigé seulement après avoir essayé. Terminer par le bilan ; si les critères ne sont pas acquis, recommencer un TP sans regarder la réponse.

## Utiliser le code fourni

Chaque chapitre comporte `Code/CHxx-TPyy-depart.js` et `Code/CHxx-TPyy-solution.js`. Copie le fichier `depart` dans un dossier personnel avant de travailler. Pour exécuter le programme :

```bash
node mon-exercice.js
```

Pour les TP du chapitre 01 utilisant un navigateur, ouvre leur fichier `CH01-TPxx-index.html`, puis la **console** du navigateur. Le fichier HTML référence le fichier de départ. Complète-le (sur une copie personnelle) et adapte le chemin `src` si tu renommes ton script.

## Bonnes habitudes

- Modifier une chose à la fois, enregistrer, relancer.
- Lire les erreurs plutôt que recopier du code au hasard.
- Tester d’abord le cas demandé, puis au moins une valeur différente.
- Ne pas confondre le formatage d’un nombre et son calcul.
- Cocher les TP dans le [[01 - Tableau de bord|tableau de bord unique]].

## Vérification automatique

Depuis la racine de ce dossier (dans un terminal) :

```bash
node Ressources/Tests/test-lot01.cjs
```

Ces tests contrôlent les **solutions fournies**. Ils ne valident pas tes propres fichiers `depart` ni l’affichage graphique du navigateur. Ils n’exigent aucune dépendance npm.

## Importer le lot suivant

Les futures archives cumulatives devront fusionner les mêmes dossiers plutôt que créer des dossiers de lot. **Ne remplace pas ton `01 - Tableau de bord.md` déjà coché sans en garder une copie** : sa structure contient déjà les 180 cases des TP, donc tu peux le conserver tel quel.


## Vérifier le lot 02 (chapitres 04 à 06)

Depuis la racine du coffre Obsidian :

```bash
node Ressources/Tests/test-lot02.cjs
```

Les solutions des 18 nouveaux TP sont lancées avec Node.js ; des scénarios supplémentaires vérifient des fonctions, les frontières de valeurs et l’absence de stock négatif. Aucun paquet npm n’est nécessaire.

Dans les futurs lots, le tableau de bord restera **le même fichier**, avec les liens mis à jour. Si tu as déjà commencé, conserve ta version avec les cases cochées et récupère seulement les nouveaux liens dans la nouvelle version.

## Lot 03 — Nouveaux exercices navigateur

Le chapitre 07 se fait avec Node.js : `node CH07-TPxx-depart.js` puis, seulement après ton essai, `node CH07-TPxx-solution.js`.

Pour les chapitres 08–09, ouvre les fichiers `CH08-TPxx-index.html` ou `CH09-TPxx-index.html` dans ton **navigateur**. Ils chargent les scripts `-depart.js`. Fais une copie du fichier avant de le modifier. La variante `-corrige.html` charge le script solution.

Les fichiers ont `defer` pour laisser le DOM se construire avant le JavaScript. Ouvre la console (F12) si la page ne réagit pas. Le chapitre 09 ne fait pas de sauvegarde : tu apprendras `localStorage` au chapitre 10.

Pour contrôler les solutions Node du chapitre 07 et la **syntaxe** des 12 solutions navigateur, depuis la racine du coffre :

```bash
node Ressources/Tests/test-lot03.cjs
```

Teste également `node Ressources/Tests/test-lot03-dom.cjs` pour simuler des clics, des champs et des rendus DOM. Aucun paquet npm n’est requis. Ces simulations ne remplacent pas un contrôle du rendu dans un navigateur.


## Lot 04 — Validation, stockage, modules et application

- **Chapitre 10 :** ouvrir la page `CH10-TPxx-index.html` via le serveur local ; ouvrir `-corrige.html` seulement après l'essai.
- **Chapitres 11 et 12 :** les imports ES nécessitent généralement une URL HTTP. À la racine de ce coffre :

```bash
node Ressources/Tests/serveur-local.cjs
```

Puis ouvrir `http://localhost:5500/` et suivre les liens de l'index des fichiers. Le serveur est local et ne nécessite pas npm.

- Pour les vérifications automatisées du lot 04 :

```bash
node Ressources/Tests/test-lot04.cjs
```

Elles contrôlent les fichiers de solution, les modules, les règles métier de TaskLite et l'intégrité des scripts ; elles ne remplacent pas les essais visuels et clavier dans un navigateur.

### Projet 01

Commencer par [[Projets/01 - TaskLite/00 - Projet TaskLite|le cahier des charges TaskLite]]. Le dossier `Depart/` ne contient pas la correction ; le dossier `Solution/` est à consulter après l'essai. Pour l'application finale, utiliser l'URL locale et vérifier la persistance après rechargement.

**Progression :** la cumulative contient toujours un unique `01 - Tableau de bord.md`. Pour garder les cases déjà cochées, sauvegarder ce fichier avant de mettre à jour le coffre.

## Lot 05 — Event Loop, Promises et Fetch

1. Lire les chapitres 13 et 14, puis exécuter leurs fichiers `Code/CHxx-TPxx-depart.js` avec `node`.
2. Vérifier chaque solution seulement après avoir proposé et testé sa propre réponse.
3. Pour le chapitre 15, démarrer **l'API locale** dans un terminal à la racine du coffre :

```bash
node Ressources/Tests/api-lot05.cjs
```

4. Dans un second terminal, aller dans le dossier `Code/` du TP et exécuter les fichiers JavaScript avec `node`. Les scripts du chapitre 15 nécessitent Node.js 20 ou plus (Fetch intégré).
5. Pour le TP 15-06, ouvrir l'URL du fichier HTML `http://127.0.0.1:5605/03%20-%20Asynchronisme%20et%20API/15%20-%20HTTP%20JSON%20et%20Fetch/Code/CH15-TP06-index.html`. Après avoir tenté le TP, la page `-corrige.html` montre la version corrigée.
6. Pour vérifier les solutions, **arrêter le serveur d’exercice s’il tourne** (les tests démarrent leur propre instance), puis lancer :

```bash
node Ressources/Tests/test-lot05.cjs
```

Le test vérifie la syntaxe des scripts, des comportements asynchrones, les statuts HTTP, la recherche et l'envoi JSON. Il ne remplace pas les essais de l'interface au navigateur. Aucun paquet npm nécessaire.

**Attention :** ne jamais utiliser l'API d'exercice sur un serveur public. Le serveur répond uniquement sur `127.0.0.1` et son CORS permissif vise seulement la démonstration locale.


## Lot 06 — Annulation, CRUD, npm et Vite

1. Depuis la racine du coffre, lancer `node Ressources/Tests/api-lot06.cjs`. L’API sera accessible uniquement en local sur `http://127.0.0.1:5616`.
2. Exécuter les TP Node des chapitres 16 et 17 en lançant leurs fichiers JavaScript. Ouvrir les TP navigateur via la route HTTP `/f/` fournie dans les énoncés, **pas** avec `file://`.
3. Pour les TP 18 avec `import.meta.env`, créer un projet **Vite vanilla** et y intégrer le script. Les sources du projet BookShelf montrent le résultat attendu.
4. Pour BookShelf, dans un second terminal, aller dans `Projets/02 - BookShelf/Solution/client`, puis `npm install` et `npm run dev`. Le projet de départ est dans `Depart/`.
5. Tester le lot et le serveur sans dépendances :

```bash
node Ressources/Tests/test-lot06.cjs
```

6. Depuis le dossier `Solution/client`, exécuter `npm test` puis `npm run build` (nécessite d’avoir installé Vite).

**Limites annoncées :** API en mémoire, accès local uniquement, aucune authentification. Vérifier les opérations et l’accessibilité dans le navigateur en complément des tests Node.js.


## Lot 07 — Exercices JavaScript avancés

Les exemples sont exécutables directement avec Node.js, sans `npm install`. Dans le dossier `Code` d’un chapitre, complète `CHxx-TPyy-depart.js`, puis exécute-le. Les corrigés `-solution.js` sont séparés. Pour vérifier les 18 solutions : `node --test "Ressources/Tests/lot07.test.cjs"` à la racine du coffre.


## Lot 08 — JavaScript avancé et KanbanJS

Les chapitres 22–24 utilisent des fichiers `.mjs` (modules ES), exécutables avec `node`. Pour vérifier les corrigés :

```bash
node --test Ressources/Tests/lot08.test.mjs
```

Le projet KanbanJS doit être ouvert via un serveur local (et non directement en `file://`) :

```bash
cd "Projets/03 - KanbanJS/Solution"
python -m http.server 8080
```

Rendez-vous ensuite sur `http://localhost:8080`. Pour les tests métier du projet :

```bash
node --test "Projets/03 - KanbanJS/Solution/tests/board.test.mjs"
```

Les tests Node valident le domaine ; ils ne garantissent pas le rendu visuel ni l'utilisation au clavier. Parcours la recette du projet. Conserve ton tableau de bord personnel si tu as déjà coché des exercices.


## Lot 09 — Node.js, fichiers, CLI et API HTTP

Tous les exercices utilisent des modules ES `.mjs` et nécessitent une version Node.js LTS récente (22 ou plus). Depuis la **racine du coffre** :

```bash
node --test Ressources/Tests/lot09.test.mjs Ressources/Tests/lot09-api-complete.test.mjs
```

Ces tests exécutent uniquement les **solutions de référence**. Pour tester ton fichier `-depart.mjs`, crée un test en remplaçant l'import par son chemin. Aucune installation npm n'est nécessaire.

Lancer la mini-API finale du chapitre 27 :

```bash
node "05 - Node et production/27 - Serveur HTTP et REST/Code/CH27-lancer.mjs" 6
```

Puis consulter `http://127.0.0.1:3000/health` et `http://127.0.0.1:3000/books`. Arrêter le serveur avec `Ctrl+C`. **Ce serveur de démonstration ne doit pas être exposé sur Internet.** La base de données et la sécurité renforcée seront traitées au lot 10.


## Lot 10 — SQLite, sécurité, production et projets finaux

**Node.js 24 LTS recommandé.** Les tests des 18 corrigés s'exécutent avec une version Node 22.16 présente dans l'environnement de préparation, avec avertissement expérimental de `node:sqlite` :

```bash
node --test Ressources/Tests/lot10.test.mjs
```

Après tes exercices : ouvrir [[Projets/04 - ProjectHub/00 - Projet ProjectHub|ProjectHub]] puis [[Projets/05 - Projet autonome/00 - Projet autonome|le projet autonome]].

Dans `Projets/04 - ProjectHub/Solution`, lancer `npm test`, puis lire le README avant `npm start`.

**Important :** le corrigé ProjectHub illustre les bases de la sécurité serveur. Il n'est pas conçu pour être exposé sur Internet tel quel. Prévoir HTTPS/reverse proxy, sauvegarde/restauration SQLite, limitation de débit, monitoring et tests supplémentaires. Le cookie `Secure` du mode production nécessite HTTPS.

**Suivi Obsidian :** le tableau de bord reste le même. Sauvegarde ta progression déjà cochée avant d'extraire l'archive finale.
