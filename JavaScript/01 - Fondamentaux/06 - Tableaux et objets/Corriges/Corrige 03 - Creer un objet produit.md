# Corrigé TP 03 — Creer un objet produit

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/06 - Tableaux et objets/TP/TP 03 - Creer un objet produit|TP 03]].

## Solution complète

```js
const produit = { id: 1, nom: "Clavier", prix: 49.9, stock: 3 };
produit.stock -= 1;
produit.categorie = "Informatique";
console.log(`Produit : ${produit.nom}`);
console.log(`Prix : ${produit.prix} €`);
console.log(`Stock : ${produit.stock}`);
console.log(`Catégorie : ${produit.categorie}`);
```

**Fichier exécutable :** [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP03-solution.js|CH06-TP03-solution.js]]

## Pourquoi cela fonctionne

Un objet regroupe des informations hétérogènes sous des noms lisibles.

## Vérifications

- `produit.nom` doit donner `Clavier`.
- `produit["stock"]` doit donner 2.

## Erreur fréquente

Changer `produit.prix` ne modifie pas automatiquement `produit.stock`.

## Réinvestissement

Refuser une vente lorsque le stock est nul. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
