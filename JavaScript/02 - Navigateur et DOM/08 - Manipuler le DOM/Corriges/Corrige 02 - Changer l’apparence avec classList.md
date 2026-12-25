# Corrigé 02 — Changer l’apparence avec classList

> À lire après une tentative réelle du TP.

## Démarche

Séparer la classe CSS du script facilite l’évolution de l’interface.

## Solution JavaScript

```js
const alerte = document.querySelector('#alerte');
 const statut = document.querySelector('#statut');
 alerte.classList.remove('masque');
 alerte.classList.add('important');
 statut.textContent = alerte.classList.contains('important') ? 'Alerte active' : 'Alerte inactive';
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP02-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP02-solution.js|le script solution]].

- [ ] Le message est visible et surligné.
- [ ] `#statut` indique « Alerte active ».

## Erreurs possibles

- Exécuter le script avant la construction du DOM.
- Injecter des chaînes de données dans `innerHTML` au lieu de créer du texte.

**Retour :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/TP/TP 02 - Changer l’apparence avec classList|revenir à l’énoncé]].
