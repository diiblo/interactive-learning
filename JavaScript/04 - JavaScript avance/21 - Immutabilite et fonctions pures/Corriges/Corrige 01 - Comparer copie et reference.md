# Corrigé 21-01 — Comparer copie et reference

## Stratégie

Un objet est accessible par référence. L’opérateur spread crée une copie superficielle.

## Solution complète

Copie exécutable : **`Code/CH21-TP01-solution.js`**.

```js
'use strict';
function renommerProduit(produit,nom){
  return {...produit,nom};
}
module.exports={renommerProduit};
if(require.main===module)console.log(renommerProduit({id:1,nom:'A'},'B'));
```

## Explication du fonctionnement

`{...produit}` crée une copie de premier niveau. Un simple `const copie=produit` conserverait la même référence.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH21-TP01-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const avant={id:1,nom:'A',prix:2};const apres=s.renommerProduit(avant,'B');
assert.deepEqual(apres,{id:1,nom:'B',prix:2});assert.deepEqual(avant,{id:1,nom:'A',prix:2});
assert.notEqual(apres,avant);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/TP/TP 01 - Comparer copie et reference|Retour au TP]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Parcours du chapitre]]
