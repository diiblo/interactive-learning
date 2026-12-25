# Corrigé 02 — Importer un export par défaut

> À lire après un essai personnel. Utilise également [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP02-corrige.html|la page corrigée]] pour constater le fonctionnement.

## Démarche

Le fichier principal importe la logique depuis des modules explicites et garde la coordination DOM. Le navigateur résout les chemins via un serveur HTTP.

## Solution complète du fichier principal

```js
import saluer from './CH11-TP02-salut.mjs';
const form = document.querySelector('#form');
const champ = document.querySelector('#champ');
const message = document.querySelector('#message');
form.addEventListener('submit', e => { e.preventDefault(); const nom = champ.value.trim(); message.textContent = nom ? saluer(nom) : 'Prénom obligatoire.'; });
```

**Fichier exécutable :** [[02 - Navigateur et DOM/11 - Modules ES/Code/CH11-TP02-solution.js|ouvrir la solution JS]].

## Pourquoi cette solution fonctionne

- Importer par défaut la fonction `saluer` du fichier fourni.
- Lire le prénom dans le formulaire ; refuser le vide.
- Afficher le salut dans `#message`.

## Tests à reproduire

1. L’import ne contient pas d’accolades.
2. Un prénom valide produit un message.

## Piège à éviter

Ne pas recopier la solution sans comprendre les changements. Recommencer en fermant cette note, puis modifier volontairement une valeur ou un événement pour observer la conséquence.
