# Corrigé 18-04 — Configurer l’URL d’une API

## Principe de la solution

Une variable VITE_ est exposée au client : jamais de secret.

**Pourquoi ce choix ?** Le code marche avec ou sans .env local ; aucun mot de passe ne se trouve dans le bundle. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH18-TP04-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const adresse = import.meta.env?.VITE_API_URL || 'http://127.0.0.1:5616';
const url = new URL('/api/livres', adresse);
const reponse=await fetch(url);
if(!reponse.ok)throw new Error(`HTTP ${reponse.status}`);
console.log((await reponse.json()).length);
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/18%20-%20npm%20Vite%20et%20architecture/Code/CH18-TP04-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

Ce TP doit s’exécuter dans un **projet Vite** pour bénéficier de `import.meta.env` (ne pas lancer directement `node`).

## À retenir

Définir l’adresse de l’API à un seul endroit, sans mettre de secret dans le frontend. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/18 - npm Vite et architecture/TP/TP 04 - Configurer l’URL d’une API|Retour au TP]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Parcours]]
