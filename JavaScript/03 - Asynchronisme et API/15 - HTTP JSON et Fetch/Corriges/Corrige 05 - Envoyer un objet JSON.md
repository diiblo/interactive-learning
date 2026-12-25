# Corrigé 15-05 — Envoyer un objet JSON

## Démarche

Utiliser JSON.stringify et method: POST.

Le code de référence se trouve dans `Code/CH15-TP05-solution.js`. Commence par comparer la structure et la gestion des erreurs, puis examine les conditions et les appels.

## Code corrigé

```js
async function envoyerBrouillon(titre) {
  if (typeof titre !== 'string' || !titre.trim()) throw new Error('Titre obligatoire');
  const reponse = await fetch('http://127.0.0.1:5605/api/echo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titre: titre.trim() }),
  });
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  return reponse.json();
}
if (require.main === module) envoyerBrouillon('Projet').then(console.log).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { envoyerBrouillon };
```

## Vérifier la correction

Exécuter `node CH15-TP05-solution.js` dans `Code/`. Vérifier le résultat annoncé : `envoyerBrouillon("Projet")` retourne un objet contenant `titre:"Projet"`.

**À retenir :** construire une requête POST. Pense au cas d’erreur et à la limite de la solution.

**Autocontrôle :** refais l’exercice en changeant les données d’entrée, sans recopier la correction.

[[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/TP/TP 05 - Envoyer un objet JSON|Retour à l’énoncé]] · [[03 - Asynchronisme et API/15 - HTTP JSON et Fetch/00 - Parcours|Parcours du chapitre]]
