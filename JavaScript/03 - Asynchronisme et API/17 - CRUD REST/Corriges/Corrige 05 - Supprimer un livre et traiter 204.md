# Corrigé 17-05 — Supprimer un livre et traiter 204

## Principe de la solution

La réponse 204 n’a pas de corps à décoder.

**Pourquoi ce choix ?** GET après suppression renvoie 404. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH17-TP05-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const base='http://127.0.0.1:5616/api/livres';
const r=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre:'Temporaire',auteur:'Ada',annee:2021,statut:'a-lire'})});
if(!r.ok)throw new Error(`HTTP ${r.status}`);const livre=await r.json();
const suppression=await fetch(`${base}/${livre.id}`,{method:'DELETE'});
if(suppression.status!==204)throw new Error('Suppression échouée');
const lecture=await fetch(`${base}/${livre.id}`);console.log({supprime:suppression.status,introuvable:lecture.status});
```

## Vérification

**Node.js** : exécuter `node Code/CH17-TP05-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP05-solution.js`.

## À retenir

Supprimer un livre créé pendant le TP. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/17 - CRUD REST/TP/TP 05 - Supprimer un livre et traiter 204|Retour au TP]] · [[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Parcours]]
