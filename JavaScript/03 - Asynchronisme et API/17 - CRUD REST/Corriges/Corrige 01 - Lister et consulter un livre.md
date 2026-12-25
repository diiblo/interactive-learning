# Corrigé 17-01 — Lister et consulter un livre

## Principe de la solution

Les URLs de détail intègrent encodeURIComponent(id).

**Pourquoi ce choix ?** Le titre du premier livre est identique dans la liste et la fiche détail. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH17-TP01-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const base='http://127.0.0.1:5616/api/livres';
async function json(url,options) {const r=await fetch(url,options);if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.json();}
const livres=await json(base);const detail=await json(`${base}/${encodeURIComponent(livres[0].id)}`);
console.log({total:livres.length,titre:detail.titre});
```

## Vérification

**Node.js** : exécuter `node Code/CH17-TP01-solution.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP01-solution.js`.

## À retenir

Écrire un client qui récupère une liste puis le détail d’un livre. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/17 - CRUD REST/TP/TP 01 - Lister et consulter un livre|Retour au TP]] · [[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Parcours]]
