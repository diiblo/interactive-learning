# Corrigé 14-05 — Charger plusieurs prix en parallèle

## Démarche

`Promise.all(ids.map(lirePrix))` conserve l’ordre des résultats.

Le code de référence se trouve dans `Code/CH14-TP05-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
async function totalPanier(ids, lirePrix) {
  if (!Array.isArray(ids) || typeof lirePrix !== 'function') throw new Error('Arguments invalides');
  const prix = await Promise.all(ids.map((id) => lirePrix(id)));
  if (!prix.every((p) => Number.isFinite(p) && p >= 0)) throw new Error('Prix invalide');
  return Math.round(prix.reduce((a, b) => a + b, 0) * 100) / 100;
}
const lirePrix = async (id) => ({ 1: 5, 2: 7 })[id];
totalPanier([1, 2], lirePrix).then(console.log).catch(console.error);
module.exports = { totalPanier };
```

## Vérifier la correction

Exécuter `node CH14-TP05-solution.js` dans `Code/`. Vérifier le résultat annoncé : Pour `[1,2]` et prix 5,7 : total 12.

**À retenir :** utiliser Promise.all. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/14 - Promises et async-await/TP/TP 05 - Charger plusieurs prix en parallèle|Retour à l’énoncé]] · [[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Parcours du chapitre]]
