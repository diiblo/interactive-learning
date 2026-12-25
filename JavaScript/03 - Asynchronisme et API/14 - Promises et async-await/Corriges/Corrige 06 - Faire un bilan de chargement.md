# Corrigé 14-06 — Faire un bilan de chargement

## Démarche

`Promise.allSettled` renvoie status et value ou reason.

Le code de référence se trouve dans `Code/CH14-TP06-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
async function bilanChargements(operations) {
  if (!Array.isArray(operations)) throw new Error('Liste attendue');
  const resultats = await Promise.allSettled(operations);
  const valides = resultats.filter((x) => x.status === 'fulfilled');
  return {
    succes: valides.length,
    echecs: resultats.length - valides.length,
    valeurs: valides.map((x) => x.value),
  };
}
bilanChargements([Promise.resolve('A'), Promise.reject(new Error('B')), Promise.resolve('C')]).then(console.log);
module.exports = { bilanChargements };
```

## Vérifier la correction

Exécuter `node CH14-TP06-solution.js` dans `Code/`. Vérifier le résultat annoncé : Une réussite suivie d’un rejet donne `succes=1`, `echecs=1`.

**À retenir :** utiliser Promise.allSettled. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/14 - Promises et async-await/TP/TP 06 - Faire un bilan de chargement|Retour à l’énoncé]] · [[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Parcours du chapitre]]
