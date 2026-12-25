# Chapitre 07 — Méthodes de tableaux, destructuration, spread et rest

> **Objectif :** passer de boucles manuelles à des transformations expressives, sans modifier accidentellement les données sources.

## 1. Comprendre les callbacks des méthodes de tableau

Une méthode comme `map` reçoit une **fonction** à appeler pour chaque élément. Elle donne à cette fonction la valeur courante, éventuellement l’indice et le tableau.

```js
const nombres = [2, 4, 6];
const doubles = nombres.map((nombre) => nombre * 2);
console.log(doubles); // [4, 8, 12]
console.log(nombres); // [2, 4, 6]
```

La flèche `(nombre) => nombre * 2` retourne immédiatement le calcul. Avec `{ ... }`, il faut écrire explicitement `return`.

## 2. Transformer avec `map`

`map` conserve **une sortie par entrée**. Par exemple, transformer des objets produit en libellés :

```js
const articles = [{ nom: 'Stylo', prix: 2 }, { nom: 'Cahier', prix: 5 }];
const textes = articles.map((a) => `${a.nom} : ${a.prix} €`);
// ['Stylo : 2 €', 'Cahier : 5 €']
```

**Attention :** une méthode peut produire un nouveau tableau tout en partageant encore ses objets avec l’ancien. `map(a => a)` ne copie pas les objets.

## 3. Filtrer avec `filter`

`filter` conserve seulement les éléments pour lesquels la callback renvoie une valeur vraie.

```js
const notes = [8, 12, 17, 9];
const admises = notes.filter((note) => note >= 10);
console.log(admises); // [12, 17]
```

`filter` n’enlève pas ces éléments du tableau original. Une liste vide produit `[]`.

## 4. Rechercher avec `find`, `some`, `every`

```js
const stock = [{ id: 1, quantite: 4 }, { id: 2, quantite: 0 }];
const article = stock.find((a) => a.id === 2); // objet, ou undefined
const enRupture = stock.some((a) => a.quantite === 0); // true
const tousDisponibles = stock.every((a) => a.quantite > 0); // false
```

- `find` : premier élément correspondant ; si absent → `undefined`.
- `some` : au moins un élément répond à la règle.
- `every` : tous les éléments répondent à la règle. Sur une liste vide, `every` renvoie `true`.

## 5. Accumuler avec `reduce`

```js
const panier = [{ prix: 5, qte: 2 }, { prix: 3, qte: 1 }];
const total = panier.reduce((somme, ligne) => somme + ligne.prix * ligne.qte, 0);
console.log(total); // 13
```

Le second argument `0` est la valeur initiale de l’accumulateur. Il permet de traiter les tableaux vides et rend le comportement prévisible.

## 6. Destructurer objets et tableaux

```js
const utilisateur = { nom: 'Awa', ville: 'Lyon', actif: true };
const { nom, ville } = utilisateur;
const [premier, second] = [10, 20];
console.log(nom, ville, premier, second); // Awa Lyon 10 20
```

Définis une valeur par défaut si une propriété est facultative : `const { role = 'membre' } = utilisateur;`.

## 7. Spread et rest : deux usages du même symbole

**Spread** développe les éléments d’une collection :

```js
const valeurs = [3, 1, 2];
const copie = [...valeurs];
const ordonnees = [...valeurs].sort((a, b) => a - b);
console.log(valeurs); // [3, 1, 2] ; l’original n’a pas été trié
const nouveauProfil = { ...utilisateur, actif: false };
```

**Rest** rassemble plusieurs arguments dans un tableau :

```js
function additionner(...nombres) {
  return nombres.reduce((somme, n) => somme + n, 0);
}
console.log(additionner(2, 3, 5)); // 10
```

Ces copies sont **superficielles** : `...` ne duplique pas automatiquement les objets imbriqués.

## 8. `sort` et `toSorted`

`sort` **modifie** le tableau utilisé. `toSorted` retourne un nouveau tableau (si disponible dans ta version de JavaScript). Pour un apprentissage compatible, copie puis trie :

```js
const prix = [5, 100, 20];
const tries = [...prix].sort((a, b) => a - b); // [5, 20, 100]
```

Sans comparaison `(a, b) => a - b`, les valeurs numériques sont classées par représentation textuelle.

## 9. Quand utiliser chaque méthode ?

| Besoin | Méthode |
|---|---|
| Une valeur transformée par élément | `map` |
| Garder certains éléments | `filter` |
| Trouver un élément | `find` |
| Tester l’existence d’un élément conforme | `some` |
| Tester une condition sur tous | `every` |
| Totaliser ou combiner | `reduce` |

**Erreur fréquente :** utiliser `map` pour exécuter des effets secondaires sans utiliser le résultat. Pour une action sans tableau de sortie, `forEach` ou une boucle conviennent mieux.

## À pratiquer

Suivre [[02 - Navigateur et DOM/07 - Methodes de tableaux/02 - Demonstration|la démonstration]] et les TP du chapitre. Les manipulations se font avec Node.js ; aucune dépendance n’est nécessaire.
