# Corrigé 14-03 — Chaîner des transformations

## Démarche

Une chaîne sans return laisse passer undefined.

Le code de référence se trouve dans `Code/CH14-TP03-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function facture(prixHT, taux) {
  if (!Number.isFinite(prixHT) || prixHT < 0 || !Number.isFinite(taux) || taux < 0) {
    return Promise.reject(new Error('Montants invalides'));
  }
  return Promise.resolve(prixHT)
    .then((prix) => prix * (1 + taux / 100))
    .then((ttc) => ttc + 3)
    .then((total) => Math.round(total * 100) / 100);
}
facture(10, 20).then(console.log).catch(console.error);
module.exports = { facture };
```

## Vérifier la correction

Exécuter `node CH14-TP03-solution.js` dans `Code/`. Vérifier le résultat annoncé : `facture(10, 20)` donne `15`.

**À retenir :** retourner chaque résultat dans then. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/14 - Promises et async-await/TP/TP 03 - Chaîner des transformations|Retour à l’énoncé]] · [[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Parcours du chapitre]]
