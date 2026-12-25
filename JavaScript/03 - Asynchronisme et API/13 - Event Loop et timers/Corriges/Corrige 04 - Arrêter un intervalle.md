# Corrigé 13-04 — Arrêter un intervalle

## Démarche

Appeler clearInterval lorsque le compteur atteint sa limite.

Le code de référence se trouve dans `Code/CH13-TP04-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function compterJusqua(max, delai = 5) {
  if (!Number.isInteger(max) || max < 1) return Promise.reject(new Error('max invalide'));
  return new Promise((resolve) => {
    const valeurs = [];
    const id = setInterval(() => {
      valeurs.push(valeurs.length + 1);
      if (valeurs.length === max) {
        clearInterval(id);
        resolve(valeurs);
      }
    }, delai);
  });
}
compterJusqua(3).then(console.log);
module.exports = { compterJusqua };
```

## Vérifier la correction

Exécuter `node CH13-TP04-solution.js` dans `Code/`. Vérifier le résultat annoncé : `compterJusqua(3, 5)` retourne `[1,2,3]`.

**À retenir :** nettoyer setInterval au bon moment. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/13 - Event Loop et timers/TP/TP 04 - Arrêter un intervalle|Retour à l’énoncé]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Parcours du chapitre]]
