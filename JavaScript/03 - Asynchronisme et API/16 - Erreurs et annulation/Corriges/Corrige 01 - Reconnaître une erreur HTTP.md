# Corrigé 16-01 — Reconnaître une erreur HTTP

## Principe de la solution

Un 404 ne rejette pas fetch : vérifier .ok avant .json().

**Pourquoi ce choix ?** La réponse 200 est décodée ; la 404 devient une erreur avec son statut. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH16-TP01-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
async function lireJSON(reponse) {
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  return reponse.json();
}
const ok = {ok:true,status:200,json:async()=>({titre:'Livre A'})};
const non = {ok:false,status:404,json:async()=>({erreur:'absent'})};
await Promise.resolve();
console.log((await lireJSON(ok)).titre);
try { await lireJSON(non); } catch (erreur) { console.log(erreur.message); }
export {lireJSON};
```

## Vérification

**Node.js** : exécuter `node Code/CH16-TP01-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH16-TP01-solution.js`.

## À retenir

Créer une fonction qui lit une réponse Fetch et signale un statut non réussi. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/16 - Erreurs et annulation/TP/TP 01 - Reconnaître une erreur HTTP|Retour au TP]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Parcours]]
