# Corrigé 15-03 — Distinguer HTTP 404 et réseau

## Démarche

Le fetch reçoit bien une réponse HTTP en cas de 404.

Le code de référence se trouve dans `Code/CH15-TP03-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
async function lireLivre(id) {
  const reponse = await fetch(`http://127.0.0.1:5605/api/livres/${encodeURIComponent(id)}`);
  if (reponse.status === 404) throw new Error('Livre introuvable');
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  return reponse.json();
}
if (require.main === module) lireLivre(999).then(console.log).catch((e) => console.log(e.message));
module.exports = { lireLivre };
```

## Vérifier la correction

Exécuter `node CH15-TP03-solution.js` dans `Code/`. Vérifier le résultat annoncé : ID 999 -> erreur `Livre introuvable`; ID 1 -> livre.

**À retenir :** examiner response.status. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/TP/TP 03 - Distinguer HTTP 404 et réseau|Retour à l’énoncé]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Parcours du chapitre]]
