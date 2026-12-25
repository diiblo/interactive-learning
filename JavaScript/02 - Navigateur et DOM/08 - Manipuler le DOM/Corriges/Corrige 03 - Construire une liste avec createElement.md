# Corrigé 03 — Construire une liste avec createElement

> À lire après une tentative réelle du TP.

## Démarche

Créer les nœuds explicitement évite de produire de l’HTML depuis des chaînes de données.

## Solution JavaScript

```js
const articles = ['Stylo', 'Cahier', 'Gomme'];
 const liste = document.querySelector('#liste');
 for (const nom of articles) {
   const li = document.createElement('li');
   li.textContent = nom;
   liste.append(li);
 }
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP03-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP03-solution.js|le script solution]].

- [ ] Trois `<li>` s’affichent dans le même ordre.
- [ ] Aucun code HTML externe n’est interpolé.

## Erreurs possibles

- Exécuter le script avant la construction du DOM.
- Injecter des chaînes de données dans `innerHTML` au lieu de créer du texte.

**Retour :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/TP/TP 03 - Construire une liste avec createElement|revenir à l’énoncé]].
