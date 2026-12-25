# Corrigé 03 — Rechercher et vérifier une collection

> À lire après une tentative réelle du TP.

## Démarche

La solution respecte l’énoncé et peut être comparée à ta propre démarche.

## Solution JavaScript

```js
const produits = [
  { id: 1, nom: 'Stylo', stock: 5 },
  { id: 2, nom: 'Cahier', stock: 1 },
  { id: 3, nom: 'Gomme', stock: 0 }
 ];
 function trouverProduit(id) {
   return produits.find((produit) => produit.id === id) ?? null;
 }
 const rupture = produits.some((produit) => produit.stock === 0);
 console.log('Recherche 2 :', trouverProduit(2)?.nom ?? 'introuvable');
 console.log('Recherche 99 :', trouverProduit(99));
 console.log('Rupture :', rupture);
```

## Exécuter et vérifier

Exécute [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP03-solution.js|le fichier solution]] avec `node CH07-TP03-solution.js`.

- [ ] `trouverProduit(2)` retrouve Cahier.
- [ ] `trouverProduit(99)` retourne `null`.
- [ ] `rupture` vaut `true` si au moins un stock est nul.

## Erreurs possibles

- Confondre `map` (transformation) et `forEach` (action).
- Modifier par erreur l’original, notamment avec `sort`.

**Retour :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/TP/TP 03 - Rechercher et vérifier une collection|revenir à l’énoncé]].
