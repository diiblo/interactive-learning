# Corrigé 18-02 — Démarrer un projet Vite vanilla

## Principe de la solution

Ne pas sélectionner React : ce cours utilise JavaScript pur.

**Pourquoi ce choix ?** La page affiche un titre personnalisé et un composant simple. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH18-TP02-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
const racine=document.querySelector('#app');
if(!racine)throw new Error('Élément #app introuvable');
const titre=document.createElement('h1');titre.textContent='Mon atelier Vite';
const info=document.createElement('p');info.textContent='JavaScript pur, modules et rechargement rapide.';
racine.replaceChildren(titre,info);
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/18%20-%20npm%20Vite%20et%20architecture/Code/CH18-TP02-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

Pour ce TP, le projet Vite du chapitre sert de contexte ; la page HTML du coffre peut servir de référence structurelle, mais la démonstration finale doit être faite dans Vite.

## À retenir

Créer un projet avec npm create vite@latest et le template vanilla. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/18 - npm Vite et architecture/TP/TP 02 - Démarrer un projet Vite vanilla|Retour au TP]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Parcours]]
