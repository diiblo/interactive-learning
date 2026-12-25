# Corrigé 13-03 — Annuler une notification

## Démarche

Conserver l’identifiant renvoyé par `setTimeout`.

Le code de référence se trouve dans `Code/CH13-TP03-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function notifier(action, delai = 50) {
  const id = setTimeout(action, delai);
  return () => clearTimeout(id);
}
let compteur = 0;
const annuler = notifier(() => { compteur += 1; }, 25);
annuler();
setTimeout(() => console.log('Notifications :', compteur), 50);
module.exports = { notifier };
```

## Vérifier la correction

Exécuter `node CH13-TP03-solution.js` dans `Code/`. Vérifier le résultat annoncé : Après une annulation immédiate, le compteur des notifications reste à 0.

**À retenir :** utiliser clearTimeout pour annuler un timer. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/13 - Event Loop et timers/TP/TP 03 - Annuler une notification|Retour à l’énoncé]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Parcours du chapitre]]
