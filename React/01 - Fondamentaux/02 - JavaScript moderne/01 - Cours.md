# Chapitre 02 — JavaScript moderne nécessaire à React

> Objectif : manipuler les données en JavaScript sans framework. Ces mécanismes reviendront dans les composants React.

**Prérequis :** chapitre 01 ; installation de Node.js. **Temps indicatif :** 3 à 5 h avec les exercices.

## 1. Exécuter un fichier JavaScript

Crée un dossier `js-lab`, puis un fichier `essai.mjs` :

```js
console.log('Bonjour ReactLab');
```

Dans le terminal, positionne-toi dans le dossier puis lance `node essai.mjs`. L'extension `.mjs` permet d'utiliser la syntaxe des modules JavaScript sans configurer un projet npm.

## 2. `const`, `let` et types courants

Utilise **`const` par défaut** pour une variable que tu ne réaffectes pas ; utilise **`let`** lorsqu'elle doit recevoir une nouvelle valeur. `const` empêche de réaffecter la variable, mais ne rend pas son objet immuable.

```js
const nom = 'Sara';             // string
let points = 10;                 // number
const actif = true;              // boolean
points += 5;
console.log(`${nom} : ${points}`); // template literal
```

`undefined` signifie notamment qu'aucune valeur n'a été affectée ; `null` sert à représenter volontairement l'absence de valeur. Évite les conversions implicites ambiguës : `'5' + 2` produit `'52'`, alors que `Number('5') + 2` produit `7`.

## 3. Fonctions et fonctions fléchées

Une fonction encapsule une opération qui peut être réutilisée :

```js
function prixTTC(prixHT, taux = 0.2) {
  return prixHT * (1 + taux);
}

const estCher = (prix) => prix > 100;
```

La fonction fléchée est fréquente dans React, en particulier avec les tableaux. Elle ne possède pas son propre `this` ; ce point deviendra utile dans d'autres contextes, mais ne nous bloque pas ici.

## 4. Tableaux : `map`, `filter`, `find`, `some`

Supposons ce tableau :

```js
const competences = [
  { id: 1, nom: 'HTML', niveau: 3 },
  { id: 2, nom: 'CSS', niveau: 2 },
  { id: 3, nom: 'JavaScript', niveau: 4 },
];
```

- `filter` sélectionne **plusieurs** éléments : `competences.filter(c => c.niveau >= 3)`.
- `map` transforme **chaque** élément : `competences.map(c => c.nom)`.
- `find` renvoie le **premier** élément correspondant (ou `undefined`).
- `some` renvoie un booléen si **au moins un** élément correspond.

Les méthodes comme `map` et `filter` créent de nouveaux tableaux. Cela évite souvent de modifier directement les données d'origine, une habitude importante en React.

## 5. Objets, déstructuration et spread

Un objet rassemble plusieurs propriétés :

```js
const profil = { nom: 'Sara', ville: 'Lyon', actif: true };
const { nom, ville } = profil;
const nouveauProfil = { ...profil, ville: 'Paris' };
```

Le **spread** `...profil` copie les propriétés à un niveau. Attention, c'est une **copie superficielle** : si une propriété contient un objet imbriqué, les deux valeurs peuvent partager cette référence.

Pour un tableau :

```js
const notes = [12, 14];
const notesMisesAJour = [...notes, 18];
```

Ce principe facilite la création d'une nouvelle version d'une donnée au lieu de modifier la précédente.

## 6. Valeurs absentes : `?.` et `??`

```js
const user = { contact: { email: 'a@exemple.fr' } };
const email = user.contact?.email ?? 'non renseigné';
```

`?.` évite une erreur lorsqu'une étape du chemin est `null` ou `undefined`. `??` applique une valeur de secours **seulement** pour `null` et `undefined`. Contrairement à `||`, il conserve `0`, `false` et la chaîne vide.

## 7. Modules `import` / `export`

`calculs.mjs` :

```js
export function somme(a, b) {
  return a + b;
}
```

`main.mjs` :

```js
import { somme } from './calculs.mjs';
console.log(somme(3, 4));
```

Un **export nommé** est importé entre accolades. Nous utiliserons aussi des exports par défaut pour les composants React, mais sans les confondre : un module peut contenir plusieurs exports nommés, et au plus un export par défaut.

## 8. Préparer React sans brûler les étapes

Quand tu verras une liste de cartes dans React, souviens-toi : `map` prépare les valeurs à afficher ; `filter` sélectionne les cartes ; un nouvel objet avec spread peut représenter un formulaire modifié. **La logique JavaScript reste du JavaScript**, même si son résultat est affiché par React.

### Erreurs fréquentes

- Oublier `return` dans une fonction fléchée avec accolades : `x => { x * 2 }` renvoie `undefined`.
- Confondre `find` (un objet) et `filter` (un tableau).
- Modifier un tableau avec `push` puis croire avoir obtenu une nouvelle référence.
- Écrire `import { addition }` alors que le module exporte `somme`.

**Démonstration :** [[01 - Fondamentaux/02 - JavaScript moderne/02 - Demonstration]]. Ensuite, réalise les six TP.
