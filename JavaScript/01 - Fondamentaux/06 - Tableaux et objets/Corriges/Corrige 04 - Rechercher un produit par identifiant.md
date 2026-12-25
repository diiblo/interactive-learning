# Corrigé TP 04 — Rechercher un produit par identifiant

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/06 - Tableaux et objets/TP/TP 04 - Rechercher un produit par identifiant|TP 04]].

## Solution complète

```js
const produits = [
  { id: 1, nom: "Clavier" },
  { id: 2, nom: "Souris" },
  { id: 3, nom: "Écran" }
];
const idRecherche = 2;
let trouve = null;
for (const produit of produits) {
  if (produit.id === idRecherche) {
    trouve = produit;
    break;
  }
}
console.log(trouve === null ? "Produit introuvable" : `Produit : ${trouve.nom}`);
```

**Fichier exécutable :** [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP04-solution.js|CH06-TP04-solution.js]]

## Pourquoi cela fonctionne

Le tableau stocke plusieurs objets homogènes ; la boucle permet de trouver un élément selon un critère.

## Vérifications

- Une liste vide doit produire `Produit introuvable`.
- Comparer `"2" === 2` donne false.

## Erreur fréquente

Comparer l’objet lui-même à un identifiant ne fonctionne pas : compare `produit.id`.

## Réinvestissement

Transformer la recherche en fonction `chercherParId(produits, id)`. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
