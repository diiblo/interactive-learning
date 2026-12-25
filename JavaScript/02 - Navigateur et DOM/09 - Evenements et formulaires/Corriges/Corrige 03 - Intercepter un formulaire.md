# Corrigé 03 — Intercepter un formulaire

> À lire après une tentative réelle du TP.

## Démarche

C’est une validation pédagogique élémentaire ; les règles avancées sont traitées au chapitre 10.

## Solution JavaScript

```js
const formulaire = document.querySelector('#formulaire');
 const titre = document.querySelector('#titre');
 const message = document.querySelector('#message');
 formulaire.addEventListener('submit', (event) => {
   event.preventDefault();
   const valeur = titre.value.trim();
   if (!valeur) {
     message.textContent = 'Titre requis';
     return;
   }
   message.textContent = `Créé : ${valeur}`;
   titre.value = '';
 });
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP03-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/09 - Evenements et formulaires/Code/CH09-TP03-solution.js|le script solution]].

- [ ] La page ne se recharge pas.
- [ ] Un titre vide ne produit aucune création.
- [ ] Une entrée correcte affiche la confirmation.

## Erreurs possibles

- Attacher plusieurs fois le même écouteur après un rendu.
- Oublier `preventDefault()` sur le formulaire ou utiliser un sélecteur incorrect.

**Retour :** [[02 - Navigateur et DOM/09 - Evenements et formulaires/TP/TP 03 - Intercepter un formulaire|revenir à l’énoncé]].
