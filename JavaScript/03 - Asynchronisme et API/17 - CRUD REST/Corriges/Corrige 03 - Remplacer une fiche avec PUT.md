# Corrigé 17-03 — Remplacer une fiche avec PUT

## Principe de la solution

PUT remplace ici la représentation complète : envoyer les champs attendus.

**Pourquoi ce choix ?** Le nouvel objet contient les nouvelles valeurs et conserve son identifiant. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH17-TP03-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const base='http://127.0.0.1:5616/api/livres';
const options=(method,payload)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
const c=await fetch(base,options('POST',{titre:'Brouillon',auteur:'Ada',annee:2022,statut:'a-lire'}));
if(c.status!==201)throw new Error('POST refusé');const livre=await c.json();
const r=await fetch(`${base}/${livre.id}`,options('PUT',{titre:'Livre corrigé',auteur:'Ada',annee:2024,statut:'termine'}));
if(!r.ok)throw new Error(`HTTP ${r.status}`);console.log((await r.json()).titre);
```

## Vérification

**Node.js** : exécuter `node Code/CH17-TP03-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP03-solution.js`.

## À retenir

Créer un livre, puis remplacer sa représentation par PUT. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/17 - CRUD REST/TP/TP 03 - Remplacer une fiche avec PUT|Retour au TP]] · [[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Parcours]]
