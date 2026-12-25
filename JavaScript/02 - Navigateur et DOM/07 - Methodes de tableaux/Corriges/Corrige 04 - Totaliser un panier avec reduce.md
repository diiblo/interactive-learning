# Corrigé 04 — Totaliser un panier avec reduce

> À lire après une tentative réelle du TP.

## Démarche

La solution respecte l’énoncé et peut être comparée à ta propre démarche.

## Solution JavaScript

```js
const panier = [
  { nom: 'Stylo', prix: 2, quantite: 3 },
  { nom: 'Cahier', prix: 5, quantite: 1 },
  { nom: 'Classeur', prix: 10, quantite: 1 }
 ];
 function totalPanier(lignes) {
   return lignes.reduce((total, ligne) => total + ligne.prix * ligne.quantite, 0);
 }
 console.log('Panier :', totalPanier(panier));
 console.log('Panier vide :', totalPanier([]));
```

## Exécuter et vérifier

Exécute [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP04-solution.js|le fichier solution]] avec `node CH07-TP04-solution.js`.

- [ ] Le panier fourni vaut 21 €.
- [ ] `totalPanier([])` retourne 0, sans erreur.

## Erreurs possibles

- Confondre `map` (transformation) et `forEach` (action).
- Modifier par erreur l’original, notamment avec `sort`.

**Retour :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/TP/TP 04 - Totaliser un panier avec reduce|revenir à l’énoncé]].
