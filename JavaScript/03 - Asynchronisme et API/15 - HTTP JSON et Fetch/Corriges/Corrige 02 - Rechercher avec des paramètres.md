# Corrigé 15-02 — Rechercher avec des paramètres

## Démarche

Ne pas concaténer la chaîne de recherche manuellement.

Le code de référence se trouve dans `Code/CH15-TP02-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
async function rechercherLivres(terme) {
  const url = new URL('http://127.0.0.1:5605/api/livres');
  url.searchParams.set('q', String(terme));
  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  const livres = await reponse.json();
  if (!Array.isArray(livres)) throw new Error('Format inattendu');
  return livres;
}
if (require.main === module) rechercherLivres('java').then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { rechercherLivres };
```

## Vérifier la correction

Exécuter `node CH15-TP02-solution.js` dans `Code/`. Vérifier le résultat annoncé : `rechercherLivres("java")` retourne le livre JavaScript.

**À retenir :** utiliser URL et URLSearchParams. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/TP/TP 02 - Rechercher avec des paramètres|Retour à l’énoncé]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Parcours du chapitre]]
