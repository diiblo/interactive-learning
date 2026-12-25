# Corrigé 14-02 — Récupérer un rejet

## Démarche

Le catch peut retourner une valeur et faire reprendre la chaîne.

Le code de référence se trouve dans `Code/CH14-TP02-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
function chargerCategorie(code) {
  if (typeof code !== 'string' || !code.trim()) return Promise.reject(new Error('Code absent'));
  return Promise.resolve({ nom: code.trim().toUpperCase() });
}
const secours = chargerCategorie('')
  .catch(() => ({ nom: 'Non classée' }));
secours.then(console.log);
module.exports = { chargerCategorie };
```

## Vérifier la correction

Exécuter `node CH14-TP02-solution.js` dans `Code/`. Vérifier le résultat annoncé : Un code vide produit `{nom:"Non classée"}` après catch.

**À retenir :** traiter catch et valeur de secours. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/14 - Promises et async-await/TP/TP 02 - Récupérer un rejet|Retour à l’énoncé]] · [[03 - Asynchronisme et API/14 - Promises et async-await/00 - Parcours|Parcours du chapitre]]
