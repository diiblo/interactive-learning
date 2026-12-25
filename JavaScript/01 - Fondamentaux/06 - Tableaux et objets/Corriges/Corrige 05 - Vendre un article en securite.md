# Corrigé TP 05 — Vendre un article en securite

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/06 - Tableaux et objets/TP/TP 05 - Vendre un article en securite|TP 05]].

## Solution complète

```js
const produits = [{ id: 1, nom: "Cahier", stock: 5 }];
function vendreProduit(produits, id, quantite) {
  if (!Number.isInteger(quantite) || quantite <= 0) return false;
  for (const produit of produits) {
    if (produit.id === id) {
      if (produit.stock < quantite) return false;
      produit.stock -= quantite;
      return true;
    }
  }
  return false;
}
console.log(`Vente 2 : ${vendreProduit(produits, 1, 2)}`);
console.log(`Vente 4 : ${vendreProduit(produits, 1, 4)}`);
console.log(`Stock final : ${produits[0].stock}`);
```

**Fichier exécutable :** [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP05-solution.js|CH06-TP05-solution.js]]

## Pourquoi cela fonctionne

Cette opération montre qu’un tableau contient des **références vers des objets** : modifier l’objet trouvé modifie l’objet contenu dans le tableau.

## Vérifications

- quantité 0 → refus.
- quantité 1.5 → refus.

## Erreur fréquente

Ne pas décrémenter avant de savoir si le stock suffit.

## Réinvestissement

Faire retourner la quantité restante en cas de réussite. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
