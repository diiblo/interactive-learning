# Corrigé 13-01 — Tracer la pile synchrone

## Démarche

Une fonction appelée se termine avant l’instruction suivante.

Le code de référence se trouve dans `Code/CH13-TP01-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function trace() {
  const etapes = ['debut'];
  function calcul() { etapes.push('calcul'); }
  calcul();
  etapes.push('fin');
  return etapes;
}
console.log(trace().join(' > '));
module.exports = { trace };
```

## Vérifier la correction

Exécuter `node CH13-TP01-solution.js` dans `Code/`. Vérifier le résultat annoncé : `trace()` donne `["debut","calcul","fin"]`.

**À retenir :** prédire la séquence avant de lancer le fichier. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/13 - Event Loop et timers/TP/TP 01 - Tracer la pile synchrone|Retour à l’énoncé]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Parcours du chapitre]]
