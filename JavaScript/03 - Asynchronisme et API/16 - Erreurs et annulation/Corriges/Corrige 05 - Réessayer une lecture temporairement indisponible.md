# Corrigé 16-05 — Réessayer une lecture temporairement indisponible

## Principe de la solution

Limiter les retries aux opérations idempotentes et erreurs temporaires.

**Pourquoi ce choix ?** Une succession 503, 503, 200 réussit à la troisième tentative ; 400 échoue immédiatement. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH16-TP05-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
export async function retryGET(url, fetcher=fetch, essais=3) {
  for (let tentative=1;tentative<=essais;tentative++) {
    const r=await fetcher(url);
    if (r.ok) return r.json();
    if (r.status!==503 || tentative===essais) throw new Error(`HTTP ${r.status}`);
    await new Promise(resolve=>setTimeout(resolve,10*tentative));
  }
}
let appels=0;
const fauxFetch=async()=>{appels++;return appels<3 ? {ok:false,status:503} : {ok:true,json:async()=>({ok:true})};};
console.log(await retryGET('/test',fauxFetch), appels);
```

## Vérification

**Node.js** : exécuter `node Code/CH16-TP05-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH16-TP05-solution.js`.

## À retenir

Créer retryGET qui recommence les lectures ayant reçu HTTP 503. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/16 - Erreurs et annulation/TP/TP 05 - Réessayer une lecture temporairement indisponible|Retour au TP]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Parcours]]
