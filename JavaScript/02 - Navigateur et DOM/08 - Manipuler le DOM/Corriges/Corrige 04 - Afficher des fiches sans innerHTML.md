# Corrigé 04 — Afficher des fiches sans innerHTML

> À lire après une tentative réelle du TP.

## Démarche

Le contenu `<Promo>` démontre la différence entre du texte et une injection de balises.

## Solution JavaScript

```js
const produits = [{ nom: 'Cahier', prix: 5 }, { nom: '<Promo>', prix: 8 }];
 const catalogue = document.querySelector('#catalogue');
 for (const produit of produits) {
   const article = document.createElement('article');
   article.classList.add('carte');
   const titre = document.createElement('h2');
   titre.textContent = produit.nom;
   const prix = document.createElement('p');
   prix.textContent = `${produit.prix} €`;
   article.append(titre, prix);
   catalogue.append(article);
 }
```

## Exécuter et vérifier

Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP04-corrige.html|la page corrigée]] dans un navigateur ; elle charge [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP04-solution.js|le script solution]].

- [ ] Deux cartes s’affichent.
- [ ] Le nom `<Promo>` reste du **texte** et ne crée pas une balise.

## Erreurs possibles

- Exécuter le script avant la construction du DOM.
- Injecter des chaînes de données dans `innerHTML` au lieu de créer du texte.

**Retour :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/TP/TP 04 - Afficher des fiches sans innerHTML|revenir à l’énoncé]].
