# Corrigé 05 — Construire une fiche accessible

> À lire après une tentative réelle du TP.

## Démarche

Les attributs techniques (`data-id`) et l’accessibilité (`alt`) répondent à deux besoins différents.

## Solution JavaScript

```js
const fiche = document.querySelector('#fiche');
 const visuel = document.querySelector('#visuel');
 const legende = document.querySelector('#legende');
 visuel.setAttribute('alt', 'Illustration d’un cahier à spirales');
 fiche.dataset.id = '42';
 legende.textContent = 'Cahier à spirales — Référence 42';
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP05-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP05-solution.js|le script solution]].

- [ ] L’image dispose d’un `alt` descriptif.
- [ ] Le conteneur contient `data-id="42"`.
- [ ] La légende est visible.

## Erreurs possibles

- Exécuter le script avant la construction du DOM.
- Injecter des chaînes de données dans `innerHTML` au lieu de créer du texte.

**Retour :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/TP/TP 05 - Construire une fiche accessible|revenir à l’énoncé]].
