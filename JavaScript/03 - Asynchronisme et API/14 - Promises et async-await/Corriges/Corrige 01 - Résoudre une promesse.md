# Corrigé 14-01 — Résoudre une promesse

## Démarche

Promise.resolve et Promise.reject sont suffisants.

Le code de référence se trouve dans `Code/CH14-TP01-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function prixApresRemise(prix, taux) {
  if (!Number.isFinite(prix) || prix < 0 || !Number.isFinite(taux) || taux < 0 || taux > 100) {
    return Promise.reject(new Error('Valeurs invalides'));
  }
  return Promise.resolve(Math.round(prix * (1 - taux / 100) * 100) / 100);
}
prixApresRemise(100, 20).then(console.log).catch(console.error);
module.exports = { prixApresRemise };
```

## Vérifier la correction

Exécuter `node CH14-TP01-solution.js` dans `Code/`. Vérifier le résultat annoncé : `prixApresRemise(100,20)` résout `80`.

**À retenir :** lire une valeur via then. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/14 - Promises et async-await/TP/TP 01 - Résoudre une promesse|Retour à l’énoncé]] · [[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Parcours du chapitre]]
