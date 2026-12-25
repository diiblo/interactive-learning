# Chapitre 11 — Organiser le code avec les modules ES

> **Objectif :** découper une application en fichiers explicites, isoler les responsabilités et réutiliser la logique métier.

## 1. Pourquoi plusieurs fichiers ?

Quand les gestionnaires d'événements, la validation et l'affichage habitent un seul script, une modification peut casser des comportements sans rapport. Une structure simple :

```text
index.html
src/
  main.js       # composition + événements
  modele.js     # règles métier pures
  vue.js        # DOM et affichage
  stockage.js   # accès au navigateur
```

## 2. Exports nommés et imports

```js
// calculs.mjs
export function total(prix, quantite) {
  return prix * quantite;
}
```

```js
// main.js
import { total } from './calculs.mjs';
console.log(total(12, 3));
```

Les chemins relatifs utilisent `./`, et **les extensions sont écrites explicitement** dans les imports exécutés directement par le navigateur.

## 3. Export par défaut

```js
// format.mjs
export default function formaterMontant(n) {
  return `${n.toFixed(2)} €`;
}
```

```js
import formater from './format.mjs';
```

Un module a au plus un export par défaut ; les exports nommés permettent de signaler plusieurs fonctions disponibles. Dans cette formation, privilégier les exports nommés quand ils clarifient l'API du fichier.

## 4. Portée, effets de bord et dépendances

Chaque module a sa portée propre. Une variable non exportée reste privée, et un module importé par plusieurs autres modules n'est pas réexécuté à chaque import dans un même graphe de modules.

Une **fonction pure** reçoit des données, renvoie un résultat et ne change pas le DOM ou le stockage :

```js
export const actifs = items => items.filter(item => !item.faite);
```

On peut tester les fonctions pures sans navigateur. Le module `vue.js` gère le DOM ; le module `stockage.js` gère `localStorage` ; le module `modele.js` gère les tableaux de tâches.

## 5. Chargement dans le navigateur

```html
<script type="module" src="./src/main.js"></script>
```

`type="module"` exécute le script en mode strict et avec un chargement différé. Les **modules ES du navigateur exigent généralement HTTP(S)** : ouvrir `index.html` par double-clic (`file://`) peut bloquer les imports à cause de règles CORS.

Pour ce lot, un serveur local sans dépendances est fourni :

```bash
node Ressources/Tests/serveur-local.cjs
```

Ouvrir ensuite `http://localhost:5500/` puis naviguer vers le dossier de l'exercice depuis l'index. On peut aussi utiliser `python -m http.server 5500` à la racine de la formation.

## 6. Couplage et imports circulaires

Un module d'affichage ne devrait pas modifier directement l'état interne d'un module de stockage. Passer des fonctions ou des valeurs aux fonctions de rendu, plutôt que d'importer `main.js` depuis `vue.js`. Les imports circulaires peuvent provoquer des problèmes d'initialisation.

## 7. Déboguer

- Si « Failed to load module script », vérifier le serveur, l'URL et le type MIME.
- Si « does not provide an export named », vérifier le nom exact et l'extension.
- En présence d'un fichier partagé, modifier **une seule responsabilité** à la fois.
- Ne pas faire fuiter d'état global en ajoutant des variables sur `window`.

**Mise en pratique :** six TP pour passer d'un import simple à une mini-fonctionnalité organisée.
