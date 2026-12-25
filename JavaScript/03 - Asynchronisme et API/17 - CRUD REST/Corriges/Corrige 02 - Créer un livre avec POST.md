# Corrigé 17-02 — Créer un livre avec POST

## Principe de la solution

Ne pas confondre validation navigateur et validation côté serveur.

**Pourquoi ce choix ?** Le serveur refuse un titre vide ; une création valide renvoie 201. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH17-TP02-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const r=await fetch('http://127.0.0.1:5616/api/livres',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre:'Les modules',auteur:'Équipe JS',annee:2023,statut:'a-lire'})});
if(r.status!==201)throw new Error(`Création refusée : ${r.status}`);
console.log((await r.json()).id);
```

## Vérification

**Node.js** : exécuter `node Code/CH17-TP02-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP02-solution.js`.

## À retenir

Envoyer un nouveau livre en JSON et lire le code HTTP 201. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/17 - CRUD REST/TP/TP 02 - Créer un livre avec POST|Retour au TP]] · [[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Parcours]]
