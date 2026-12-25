# Chapitre 01 — Comprendre JavaScript et préparer son environnement

> **But :** distinguer HTML, CSS et JavaScript, comprendre ce que fait un moteur JavaScript et lancer ses premiers scripts dans le navigateur et avec Node.js.

## 1. À quoi sert JavaScript ?

Une page web associe généralement trois responsabilités :

- **HTML** décrit le contenu : titres, paragraphes, formulaires.
- **CSS** règle la présentation : couleurs, espacements, disposition.
- **JavaScript** définit le comportement : réaction aux clics, calculs, mises à jour, échanges avec un serveur.

Le langage ne se limite pas au navigateur. Avec **Node.js**, on exécute JavaScript sur un ordinateur ou un serveur sans page HTML. Le *moteur* exécute le code ; l'*environnement* fournit des outils en plus du langage. Par exemple, le navigateur expose `document` et `window`, tandis que Node expose notamment `process`. Cette différence explique pourquoi un script qui utilise `document.querySelector()` ne fonctionne pas tel quel dans Node.

### Premier exemple

```js
console.log("Bonjour JavaScript !");
```

`console` est un objet fourni par l'environnement d'exécution ; `log` est une méthode qui affiche une information dans la console. Cette instruction ne modifie pas la page visible.

## 2. Préparer son environnement

1. Installer une version **LTS** de Node.js depuis le site officiel.
2. Vérifier dans un terminal : `node --version` et `npm --version`.
3. Installer un éditeur de code, par exemple Visual Studio Code.
4. Ouvrir les outils de développement du navigateur (touche F12 ou menu du navigateur), onglet **Console**.
5. Créer un dossier `js-lab/` et un fichier `bonjour.js`.
6. Exécuter `node bonjour.js`.

Pour l'instant, **npm n'est pas nécessaire** : Node suffit à exécuter nos scripts. `npm` sera présenté au chapitre 18.

## 3. Deux manières d'exécuter un script

### Dans Node.js

Dans le terminal, depuis le dossier du fichier :

```bash
node bonjour.js
```

Node exécute le fichier et affiche les messages dans le terminal.

### Dans une page HTML

```html
<!doctype html>
<html lang="fr">
  <head><meta charset="UTF-8"><title>Mon essai</title></head>
  <body>
    <h1>JavaScript dans le navigateur</h1>
    <script src="bonjour.js" defer></script>
  </body>
</html>
```

Ouvrir `index.html` dans un navigateur et consulter la **console du navigateur**. L'attribut `defer` diffère l'exécution du script classique jusqu'à l'analyse du document HTML. Ne pas confondre l'affichage dans la console et celui dans la page.

## 4. Lire un programme ligne par ligne

```js
console.log("Début");
console.log("Deuxième instruction");
console.log("Fin");
```

Le moteur évalue ces instructions dans l'ordre. Ici, aucune tâche asynchrone n'intervient. Une instruction est généralement terminée par `;` : JavaScript peut parfois l'ajouter automatiquement, mais **nous l'écrivons explicitement** pour garder de bonnes habitudes.

Une chaîne de caractères se place entre guillemets (`"..."` ou `'...'`) ou entre accents graves (`` `...` ``). Des mots sans guillemets sont interprétés comme des noms de variables ou d'autres identifiants. Ainsi `console.log(Bonjour);` échoue si `Bonjour` n'existe pas.

## 5. Déboguer : observer plutôt que deviner

Trois outils utiles dès aujourd'hui :

- `console.log(...)` pour inspecter le déroulement et les valeurs.
- `console.error(...)` pour afficher un message d'erreur volontaire.
- La **pile d'appels / stack trace** de la console qui indique le fichier et la ligne en cause.

```js
console.log("Étape A");
console.log("Étape B");
```

Dans l'éditeur ou dans l'onglet **Sources** du navigateur, poser un point d'arrêt pour exécuter le code ligne après ligne. Une erreur de syntaxe empêche l'exécution correcte du fichier ; une erreur d'exécution peut survenir après des instructions déjà exécutées.

## 6. Reconnaître les environnements

```js
console.log(typeof window);   // navigateur : "object" ; Node : "undefined"
console.log(typeof process);  // Node : "object" ; navigateur : souvent "undefined"
```

`typeof` retourne une chaîne donnant le type de son opérande. Ici, son usage est utile car il n'échoue pas sur ces identifiants non déclarés. En revanche, accéder directement à `window.location` dans Node provoquerait une erreur.

## 7. Erreurs fréquentes

- Écrire un chemin incorrect : `node fichier.js` cherche le fichier depuis le dossier courant.
- Confondre la console de l'éditeur, celle du terminal et celle du navigateur.
- Tenter d'utiliser `document` dans Node : ce n'est pas une fonction standard du langage.
- Utiliser des guillemets typographiques `“ ”` au lieu de guillemets de code `" "`.
- Mettre `console.log("ok")` dans le HTML sans balise `<script>`.

## 8. Ce qu'il faut retenir

**JavaScript est le langage ; Node et le navigateur sont des environnements d'exécution.** Distinguer les deux avant d'apprendre les variables évite beaucoup d'erreurs. Au chapitre suivant, nous allons stocker des informations plutôt que répéter des valeurs directement dans le code.
