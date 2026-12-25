# Démonstration — Créer et vendre un produit en mémoire

**Temps conseillé : 15–20 minutes** · [[01 - Fondamentaux/06 - Tableaux et objets/01 - Cours|Revenir au cours]]

1. Avant de lancer le script, prédis les premières lignes et la dernière valeur.
2. Ouvre `Code/demo-CH06.js` et relis les commentaires.
3. Lance `node demo-CH06.js` depuis le dossier `Code`.
4. Compare la sortie avec le comportement décrit ci-dessous.
5. Modifie une seule valeur de départ, prédis le résultat puis relance le programme.

```js
const catalogue = [{ id: 1, nom: "Carnet", stock: 4 }];
function vendre(id, quantite) {
  for (const produit of catalogue) {
    if (produit.id === id && Number.isInteger(quantite) && quantite > 0 && produit.stock >= quantite) {
      produit.stock -= quantite;
      return true;
    }
  }
  return false;
}
console.log(vendre(1, 2));
console.log(vendre(1, 4));
console.log(catalogue[0].stock);
```

**À observer :** La vente de 2 carnets réussit, celle de 4 est refusée et le stock reste à 2.

**Question de transfert :** quelle condition ou quel paramètre devrais-tu modifier pour réutiliser cette démonstration dans un autre contexte ?

**Suite :** [[01 - Fondamentaux/06 - Tableaux et objets/TP/TP 01 - Manipuler un tableau de courses|TP 01]].
