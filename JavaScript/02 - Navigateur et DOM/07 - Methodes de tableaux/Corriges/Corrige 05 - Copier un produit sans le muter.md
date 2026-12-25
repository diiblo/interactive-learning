# Corrigé 05 — Copier un produit sans le muter

> À lire après une tentative réelle du TP.

## Démarche

La solution respecte l’énoncé et peut être comparée à ta propre démarche.

## Solution JavaScript

```js
const produit = { id: 1, nom: 'Clavier', prix: 30, stock: 4 };
 const { nom, prix, stock } = produit;
 const promo = { ...produit, prix: prix - 3 };
 const catalogue = [promo, { id: 2, nom: 'Souris', prix: 15, stock: 6 }];
 console.log('Produit :', nom, prix, stock);
 console.log('Prix original :', produit.prix);
 console.log('Prix promo :', promo.prix);
 console.log('Nombre de produits :', catalogue.length);
```

## Exécuter et vérifier

Exécute [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP05-solution.js|le fichier solution]] avec `node CH07-TP05-solution.js`.

- [ ] Le prix initial reste 30 €.
- [ ] Le prix dans la nouvelle fiche devient 27 €.
- [ ] Les deux objets sont des références distinctes.

## Erreurs possibles

- Confondre `map` (transformation) et `forEach` (action).
- Modifier par erreur l’original, notamment avec `sort`.

**Retour :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/TP/TP 05 - Copier un produit sans le muter|revenir à l’énoncé]].
