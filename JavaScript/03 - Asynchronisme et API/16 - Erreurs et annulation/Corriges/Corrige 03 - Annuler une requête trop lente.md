# Corrigé 16-03 — Annuler une requête trop lente

## Principe de la solution

Le signal se transmet via fetch(url, {signal}).

**Pourquoi ce choix ?** La demande de 500 ms est interrompue avec une limite de 30 ms. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH16-TP03-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
export async function fetchAvecDelai(url, ms = 200) {
  const controleur = new AbortController();
  const timer = setTimeout(() => controleur.abort(), ms);
  try {
    const reponse = await fetch(url, { signal: controleur.signal });
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    return await reponse.json();
  } finally { clearTimeout(timer); }
}
try {
  await fetchAvecDelai('http://127.0.0.1:5616/api/slow?ms=500',30);
} catch (erreur) { console.log(erreur.name); }
```

## Vérification

**Node.js** : exécuter `node Code/CH16-TP03-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH16-TP03-solution.js`.

## À retenir

Écrire une fonction qui interrompt un fetch lorsque sa durée dépasse une limite. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/16 - Erreurs et annulation/TP/TP 03 - Annuler une requête trop lente|Retour au TP]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Parcours]]
