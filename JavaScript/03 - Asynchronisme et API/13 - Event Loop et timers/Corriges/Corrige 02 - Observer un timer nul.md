# Corrigé 13-02 — Observer un timer nul

## Démarche

Résoudre la Promise dans le callback du timer.

Le code de référence se trouve dans `Code/CH13-TP02-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function ordonner() {
  const etapes = ['debut'];
  return new Promise((resolve) => {
    setTimeout(() => {
      etapes.push('timer');
      resolve(etapes);
    }, 0);
    etapes.push('fin');
  });
}
ordonner().then((etapes) => console.log(etapes.join(' > ')));
module.exports = { ordonner };
```

## Vérifier la correction

Exécuter `node CH13-TP02-solution.js` dans `Code/`. Vérifier le résultat annoncé : Attendu : `debut > fin > timer`.

**À retenir :** distinguer code synchrone et callback planifié. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/13 - Event Loop et timers/TP/TP 02 - Observer un timer nul|Retour à l’énoncé]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Parcours du chapitre]]
