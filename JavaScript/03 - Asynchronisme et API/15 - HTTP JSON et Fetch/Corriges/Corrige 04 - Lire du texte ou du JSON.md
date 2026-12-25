# Corrigé 15-04 — Lire du texte ou du JSON

## Démarche

`response.headers.get("content-type")` peut valoir null.

Le code de référence se trouve dans `Code/CH15-TP04-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
async function chargerRessource(chemin) {
  const autorises = ['/api/message', '/api/livres'];
  if (!autorises.includes(chemin)) throw new Error('Route interdite');
  const reponse = await fetch(`http://127.0.0.1:5605${chemin}`);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const type = reponse.headers.get('content-type') ?? '';
  if (type.includes('application/json')) return reponse.json();
  if (type.startsWith('text/plain')) return reponse.text();
  throw new Error('Format non pris en charge');
}
if (require.main === module) Promise.all([chargerRessource('/api/message'), chargerRessource('/api/livres')]).then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { chargerRessource };
```

## Vérifier la correction

Exécuter `node CH15-TP04-solution.js` dans `Code/`. Vérifier le résultat annoncé : Message -> chaîne, livres -> tableau.

**À retenir :** choisir le bon lecteur de réponse. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/TP/TP 04 - Lire du texte ou du JSON|Retour à l’énoncé]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Parcours du chapitre]]
