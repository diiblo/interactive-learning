# Corrigé 02 — Isoler les stocks faibles

> À lire après une tentative réelle du TP.

## Démarche

La solution respecte l’énoncé et peut être comparée à ta propre démarche.

## Solution JavaScript

```js
const produits = [
  { nom: 'Stylo', stock: 8 }, { nom: 'Cahier', stock: 2 },
  { nom: 'Gomme', stock: 0 }, { nom: 'Classeur', stock: 4 }
 ];
 const faibles = produits.filter((produit) => produit.stock <= 2);
 console.log('Stocks faibles :', faibles.map((p) => p.nom).join(', '));
 console.log('Inventaire initial :', produits.length);
```

## Exécuter et vérifier

Exécute [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP02-solution.js|le fichier solution]] avec `node CH07-TP02-solution.js`.

- [ ] Seuls Cahier et Gomme apparaissent.
- [ ] L’inventaire d’origine conserve ses quatre produits.

## Erreurs possibles

- Confondre `map` (transformation) et `forEach` (action).
- Modifier par erreur l’original, notamment avec `sort`.

**Retour :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/TP/TP 02 - Isoler les stocks faibles|revenir à l’énoncé]].
