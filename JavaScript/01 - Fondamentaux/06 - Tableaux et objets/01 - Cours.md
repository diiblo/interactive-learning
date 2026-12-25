# Chapitre 06 — Tableaux, objets et manipulation des données

> **Objectif :** conserver plusieurs valeurs dans un tableau, décrire une entité sous forme d’objet et faire fonctionner les deux ensemble.

## 1. Tableau : une collection ordonnée

```js
const villes = ["Lyon", "Paris", "Lille"];
console.log(villes[0]);     // Lyon
console.log(villes.length); // 3
```

L’indice du premier élément vaut **0** ; le dernier est à `length - 1`. Une position absente donne généralement `undefined`. Le tableau garde l’ordre d’insertion.

## 2. Ajouter, retirer et modifier

```js
const taches = ["Lire", "Coder"];
taches.push("Tester"); // ajout en fin
taches[0] = "Réviser";   // modification
taches.pop();           // retire le dernier
console.log(taches);    // ["Réviser", "Coder"]
```

Même déclaré avec `const`, un tableau peut voir son **contenu** modifié ; seul le changement de référence de la variable est interdit. Pour éviter une mutation, on pourra créer une copie (`[...taches]`) : cette technique sera approfondie au chapitre 07 et dans les cours sur l’immutabilité.

## 3. Parcourir un tableau

```js
const notes = [12, 15, 18];
let somme = 0;
for (const note of notes) {
  somme += note;
}
console.log(somme / notes.length); // 15
```

`for...of` donne directement chaque **valeur**. Si tu as besoin de la position, un `for (let i = 0; i < notes.length; i++)` convient aussi. Attention aux tableaux vides : une moyenne doit vérifier `notes.length > 0` avant la division.

## 4. Objet : une entité avec des propriétés

```js
const produit = { id: 10, nom: "Souris", prix: 25, stock: 4 };
console.log(produit.nom);       // Souris
console.log(produit["prix"]);   // 25
produit.stock = 3;
produit.categorie = "Accessoires";
```

Un tableau représente souvent une **liste** ; un objet représente une **fiche**. `nom`, `prix`, `stock` sont des propriétés nommées. Une propriété absente retourne `undefined` ; si tu dois distinguer explicitement l’absence, vérifie l’existence de la clé.

## 5. Tableau d’objets : données métier

```js
const produits = [
  { id: 1, nom: "Stylo", stock: 8 },
  { id: 2, nom: "Cahier", stock: 5 }
];
for (const produit of produits) {
  console.log(`${produit.nom} : ${produit.stock}`);
}
```

Chaque objet a la même forme générale, ce qui permet d’appliquer les mêmes règles. Une recherche manuelle repose sur une comparaison stricte d’identifiants :

```js
let trouve = null;
for (const produit of produits) {
  if (produit.id === 2) { trouve = produit; break; }
}
console.log(trouve?.nom ?? "Introuvable");
```

Le `?.` et `??` sont montrés en aperçu ; tu peux employer un `if` classique dans les TP. Les méthodes `map`, `filter`, `find` et la destructuration seront étudiées au chapitre 07.

## 6. Références : attention aux mutations

```js
const article = { stock: 5 };
const autreNom = article;
autreNom.stock = 2;
console.log(article.stock); // 2
```

Les deux variables pointent vers le **même objet**. Copier une référence ne crée pas un nouvel objet. Avec un tableau d’objets, modifier un objet trouvé modifie aussi les données visibles à travers le tableau. C’est utile pour une vente locale, mais demande de la prudence dans une grande application.

## 7. Prendre en charge les cas limites

Pour un inventaire, vérifie une quantité entière strictement positive, l’existence du produit et un stock suffisant **avant** de décrémenter. `Number.isInteger()` évite les ventes de 1.5 article. Pour des montants monétaires réels, la précision des décimaux exige une stratégie adaptée ; les calculs du chapitre restent pédagogiques.

## 8. Une méthode simple pour modéliser

1. Identifier les entités : produit, client, commande.
2. Identifier les propriétés nécessaires : `id`, `nom`, `prix`, `stock`.
3. Représenter chaque fiche par un objet.
4. Regrouper plusieurs fiches dans un tableau.
5. Écrire de petites fonctions métier pour consulter et modifier ces données.
6. Tester les cas limites avant d’ajouter une interface graphique.

## 9. Exercice de préparation au navigateur

Le mini-inventaire du TP 06 fonctionne **en console**. Au lot suivant, nous utiliserons des méthodes de tableaux, puis le DOM pour afficher ces données dans une page. L’objectif de ce chapitre est de posséder une base de données **en mémoire**, sans outil externe.
