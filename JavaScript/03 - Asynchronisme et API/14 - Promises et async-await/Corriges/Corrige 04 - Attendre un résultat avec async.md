# Corrigé 14-04 — Attendre un résultat avec async

## Démarche

Construire attendre(ms) sur setTimeout.

Le code de référence se trouve dans `Code/CH14-TP04-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function simulerLivraison(produit, delai = 10) {
  if (typeof produit !== 'string' || !produit.trim() || !Number.isFinite(delai) || delai < 0) {
    throw new Error('Arguments invalides');
  }
  await attendre(delai);
  return { produit: produit.trim(), etat: 'livré' };
}
simulerLivraison('Livre', 10).then(console.log).catch(console.error);
module.exports = { simulerLivraison };
```

## Vérifier la correction

Exécuter `node CH14-TP04-solution.js` dans `Code/`. Vérifier le résultat annoncé : `await simulerLivraison("Livre",10)` donne un objet livré.

**À retenir :** transformer un timer en Promise. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/14 - Promises et async-await/TP/TP 04 - Attendre un résultat avec async|Retour à l’énoncé]] · [[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Parcours du chapitre]]
