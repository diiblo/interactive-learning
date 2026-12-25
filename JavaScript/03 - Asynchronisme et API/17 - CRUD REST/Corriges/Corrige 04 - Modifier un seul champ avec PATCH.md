# Corrigé 17-04 — Modifier un seul champ avec PATCH

## Principe de la solution

PATCH doit refuser tout champ métier inconnu.

**Pourquoi ce choix ?** Le statut change sans effacer les autres propriétés. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH17-TP04-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const base='http://127.0.0.1:5616/api/livres';
const c=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titre:'État',auteur:'Ada',annee:2020,statut:'a-lire'})});
if(!c.ok)throw new Error(`HTTP ${c.status}`);const a=await c.json();
const r=await fetch(`${base}/${a.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({statut:'termine'})});
if(!r.ok)throw new Error(`HTTP ${r.status}`);const b=await r.json();
console.log({titre:b.titre,statut:b.statut});
```

## Vérification

**Node.js** : exécuter `node Code/CH17-TP04-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP04-solution.js`.

## À retenir

Mettre à jour uniquement le statut de lecture d’un livre. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/17 - CRUD REST/TP/TP 04 - Modifier un seul champ avec PATCH|Retour au TP]] · [[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Parcours]]
