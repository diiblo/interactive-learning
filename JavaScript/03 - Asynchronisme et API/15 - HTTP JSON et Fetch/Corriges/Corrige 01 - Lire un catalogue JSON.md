# Corrigé 15-01 — Lire un catalogue JSON

## Démarche

`const r = await fetch(url)` puis `if (!r.ok) throw ...`.

Le code de référence se trouve dans `Code/CH15-TP01-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
const BASE = 'http://127.0.0.1:5605';
async function lireLivres() {
  const reponse = await fetch(`${BASE}/api/livres`);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const livres = await reponse.json();
  if (!Array.isArray(livres)) throw new Error('Format inattendu');
  return livres;
}
if (require.main === module) lireLivres().then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { lireLivres };
```

## Vérifier la correction

Exécuter `node CH15-TP01-solution.js` dans `Code/`. Vérifier le résultat annoncé : Une liste de trois livres est reçue.

**À retenir :** utiliser fetch, ok et json. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/TP/TP 01 - Lire un catalogue JSON|Retour à l’énoncé]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Parcours du chapitre]]
