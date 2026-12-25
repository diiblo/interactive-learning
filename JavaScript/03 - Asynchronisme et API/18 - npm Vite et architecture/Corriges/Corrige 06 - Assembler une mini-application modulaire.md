# Corrigé 18-06 — Assembler une mini-application modulaire

## Principe de la solution

Le projet BookShelf fournit un exemple complet avec cette même architecture.

**Pourquoi ce choix ?** Un utilisateur peut créer et supprimer un livre depuis le navigateur ; npm run build produit dist/. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH18-TP06-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
import {lireLivres} from './lib/booksApi.js';
const statut=document.querySelector('#statut');const liste=document.querySelector('#liste');
async function charger(){statut.textContent='Chargement…';try {const livres=await lireLivres();liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));statut.textContent=`${livres.length} livres chargés`;}catch(e){statut.textContent=e.message;}}
charger();
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/18%20-%20npm%20Vite%20et%20architecture/Code/CH18-TP06-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

Pour ce TP, le projet Vite du chapitre sert de contexte ; la page HTML du coffre peut servir de référence structurelle, mais la démonstration finale doit être faite dans Vite.

## À retenir

Assembler catalogue, formulaire et boutons à partir des modules précédents. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/18 - npm Vite et architecture/TP/TP 06 - Assembler une mini-application modulaire|Retour au TP]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Parcours]]
