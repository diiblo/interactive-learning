# Corrigé 06 — Mini-rapport d’inventaire

> À lire après une tentative réelle du TP.

## Démarche

La solution respecte l’énoncé et peut être comparée à ta propre démarche.

## Solution JavaScript

```js
const produits = [
  { id: 1, nom: 'Stylo', prix: 2, stock: 10 },
  { id: 2, nom: 'Cahier', prix: 5, stock: 3 },
  { id: 3, nom: 'Gomme', prix: 1, stock: 0 },
  { id: 4, nom: 'Classeur', prix: 10, stock: 4 }
 ];
 function rapport(catalogue) {
   const disponibles = catalogue.filter(({ stock }) => stock > 0);
   const valeur = catalogue.reduce((total, { prix, stock }) => total + prix * stock, 0);
   const nomsTries = [...catalogue].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
     .map(({ nom }) => nom);
   const revalorises = catalogue.map((produit) => ({ ...produit, prix: produit.prix * 1.1 }));
   return { disponibles, valeur, nomsTries, revalorises };
 }
 const resultat = rapport(produits);
 console.log('Disponibles :', resultat.disponibles.length);
 console.log('Valeur stock :', resultat.valeur);
 console.log('Noms triés :', resultat.nomsTries.join(', '));
 console.log('Premier prix revalorisé :', resultat.revalorises[0].prix);
 console.log('Premier prix original :', produits[0].prix);
```

## Exécuter et vérifier

Exécute [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP06-solution.js|le fichier solution]] avec `node CH07-TP06-solution.js`.

- [ ] 3 produits disponibles, valeur totale du stock : 75 €.
- [ ] Le tri n’altère pas l’ordre de `produits`.
- [ ] Le premier produit initial reste à 2 €.

## Erreurs possibles

- Confondre `map` (transformation) et `forEach` (action).
- Modifier par erreur l’original, notamment avec `sort`.

**Retour :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/TP/TP 06 - Mini-rapport d’inventaire|revenir à l’énoncé]].
