# Corrigé 13-05 — Comparer microtâche et timer

## Démarche

Résoudre seulement quand le callback timer a été exécuté.

Le code de référence se trouve dans `Code/CH13-TP05-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function scenario() {
  const etapes = ['synchrone'];
  return new Promise((resolve) => {
    Promise.resolve().then(() => etapes.push('micro-1'));
    queueMicrotask(() => etapes.push('micro-2'));
    setTimeout(() => {
      etapes.push('timer');
      resolve(etapes);
    }, 0);
  });
}
scenario().then((x) => console.log(x.join(' > ')));
module.exports = { scenario };
```

## Vérifier la correction

Exécuter `node CH13-TP05-solution.js` dans `Code/`. Vérifier le résultat annoncé : Résultat attendu : `synchrone > micro-1 > micro-2 > timer`.

**À retenir :** placer Promise.then avant un timer. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/13 - Event Loop et timers/TP/TP 05 - Comparer microtâche et timer|Retour à l’énoncé]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Parcours du chapitre]]
