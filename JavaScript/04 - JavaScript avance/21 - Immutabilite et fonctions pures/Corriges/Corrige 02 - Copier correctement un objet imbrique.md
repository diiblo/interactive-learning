# Corrigé 21-02 — Copier correctement un objet imbrique

## Stratégie

Une copie superficielle de `client` ne suffit pas si tu modifies ensuite `adresse.ville`.

## Solution complète

Copie exécutable : **`Code/CH21-TP02-solution.js`**.

```js
'use strict';
function changerVille(client,ville){
  return {...client,adresse:{...client.adresse,ville}};
}
module.exports={changerVille};
if(require.main===module)console.log(changerVille({nom:'A',adresse:{ville:'Lyon',cp:'69000'}},'Paris'));
```

## Explication du fonctionnement

Le spread est superficiel. Pour modifier immuablement un niveau imbriqué, il faut reconstruire tous les niveaux traversés.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH21-TP02-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const a={nom:'A',adresse:{ville:'Lyon',cp:'69000'}};
const b=s.changerVille(a,'Paris');assert.equal(a.adresse.ville,'Lyon');
assert.equal(b.adresse.ville,'Paris');assert.equal(b.adresse.cp,'69000');
assert.notEqual(a.adresse,b.adresse);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/TP/TP 02 - Copier correctement un objet imbrique|Retour au TP]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Parcours du chapitre]]
