# Corrigé 18-03 — Séparer service API et affichage

## Principe de la solution

Isoler les responsabilités pour rendre le service réutilisable.

**Pourquoi ce choix ?** La page affiche les livres et gère une erreur sans mélanger DOM et HTTP. La solution sépare le chemin normal du traitement d’erreur et ne suppose pas qu’une réponse HTTP est toujours réussie.

## Code complet

Le fichier de référence est `Code/CH18-TP03-solution.js`. Tu peux recopier et modifier l’exemple complet :

```js
import {lireLivres} from './lib/booksApi.js';
const liste=document.querySelector('#liste');const statut=document.querySelector('#statut');
try{const livres=await lireLivres();liste.replaceChildren(...livres.map(l=>{const li=document.createElement('li');li.textContent=l.titre;return li;}));statut.textContent=`${livres.length} livres`;}
catch(e){statut.textContent=`Erreur : ${e.message}`;}
```

## Vérification

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/18%20-%20npm%20Vite%20et%20architecture/Code/CH18-TP03-corrige.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

Pour ce TP, le projet Vite du chapitre sert de contexte ; la page HTML du coffre peut servir de référence structurelle, mais la démonstration finale doit être faite dans Vite.

## À retenir

Créer deux modules distincts : récupération des livres et rendu des titres. Avant de passer au TP suivant, modifie au moins une donnée de test, provoque un échec et vérifie que ton programme reste compréhensible.

[[03 - Asynchronisme et API/18 - npm Vite et architecture/TP/TP 03 - Séparer service API et affichage|Retour au TP]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Parcours]]
