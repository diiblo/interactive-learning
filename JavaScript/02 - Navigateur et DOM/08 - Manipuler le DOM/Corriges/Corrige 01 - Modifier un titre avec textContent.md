# Corrigé 01 — Modifier un titre avec textContent

> À lire après une tentative réelle du TP.

## Démarche

On modifie le contenu **texte**, et non le HTML arbitraire. La présence du nœud est vérifiée avant utilisation.

## Solution JavaScript

```js
const titre = document.getElementById('titre');
 if (!titre) throw new Error('Élément #titre introuvable');
 titre.textContent = 'Mon catalogue JavaScript';
 console.log('Titre :', titre.textContent);
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP01-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP01-solution.js|le script solution]].

- [ ] Le titre change dès l’ouverture de la page.
- [ ] Aucune erreur `null` dans la console.

## Erreurs possibles

- Exécuter le script avant la construction du DOM.
- Injecter des chaînes de données dans `innerHTML` au lieu de créer du texte.

**Retour :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/TP/TP 01 - Modifier un titre avec textContent|revenir à l’énoncé]].
