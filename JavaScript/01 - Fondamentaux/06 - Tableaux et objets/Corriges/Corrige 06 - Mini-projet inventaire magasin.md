# Corrigé TP 06 — Mini-projet inventaire magasin

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/06 - Tableaux et objets/TP/TP 06 - Mini-projet inventaire magasin|TP 06]].

## Solution complète

```js
const inventaire = [
  { id: 1, nom: "Stylo", prix: 2, stock: 10 },
  { id: 2, nom: "Cahier", prix: 5, stock: 4 },
  { id: 3, nom: "Classeur", prix: 8, stock: 2 }
];
function trouverProduit(inventaire, id) {
  for (const produit of inventaire) {
    if (produit.id === id) return produit;
  }
  return null;
}
function vendre(inventaire, id, quantite) {
  if (!Number.isInteger(quantite) || quantite <= 0) return false;
  const produit = trouverProduit(inventaire, id);
  if (produit === null || produit.stock < quantite) return false;
  produit.stock -= quantite;
  return true;
}
function valeurStock(inventaire) {
  let valeur = 0;
  for (const produit of inventaire) {
    valeur += produit.prix * produit.stock;
  }
  return valeur;
}
console.log(`Vente stylos : ${vendre(inventaire, 1, 3)}`);
console.log(`Vente cahiers : ${vendre(inventaire, 2, 2)}`);
console.log(`Vente classeurs : ${vendre(inventaire, 3, 99)}`);
console.log(`Valeur du stock : ${valeurStock(inventaire).toFixed(2)} €`);
```

**Fichier exécutable :** [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP06-solution.js|CH06-TP06-solution.js]]

## Pourquoi cela fonctionne

Cette mini-application est le socle d’un futur tableau de bord : fonctions métier séparées et données regroupées dans un tableau d’objets.

## Vérifications

- Avec inventaire vide, valeurStock([]) → 0.
- Un produit absent ou une quantité 0 provoque une vente refusée.

## Erreur fréquente

Prendre les prix comme des chaînes de caractères provoque des calculs trompeurs : garde des nombres.

## Réinvestissement

Ajouter un contrôleur de doublons lors d’un ajout de produit. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
