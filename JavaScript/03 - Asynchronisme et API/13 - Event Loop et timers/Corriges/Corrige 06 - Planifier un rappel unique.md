# Corrigé 13-06 — Planifier un rappel unique

## Démarche

Garder le timer dans la fermeture (closure).

Le code de référence se trouve dans `Code/CH13-TP06-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function creerRappel(action) {
  let timer = null;
  return {
    programmer(delai) {
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        action();
      }, delai);
    },
    annuler() {
      if (timer !== null) clearTimeout(timer);
      timer = null;
    },
  };
}
let appels = 0;
const rappel = creerRappel(() => { appels += 1; });
rappel.programmer(25);
rappel.programmer(10);
setTimeout(() => console.log('Appels :', appels), 45);
module.exports = { creerRappel };
```

## Vérifier la correction

Exécuter `node CH13-TP06-solution.js` dans `Code/`. Vérifier le résultat annoncé : Deux appels immédiats à `programmer` déclenchent une seule fois l’action.

**À retenir :** assembler timers et annulation. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/13 - Event Loop et timers/TP/TP 06 - Planifier un rappel unique|Retour à l’énoncé]] · [[03 - Asynchronisme et API/13 - Event Loop et timers/00 - Parcours|Parcours du chapitre]]
