# Corrigé 21-05 — Trier sans modifier la source

## Stratégie

`sort` modifie son tableau ; trie une copie avec `[...notes].sort(...)`.

## Solution complète

Copie exécutable : **`Code/CH21-TP05-solution.js`**.

```js
'use strict';
function classement(notes){
  return [...notes].sort((a,b)=>b.score-a.score||a.nom.localeCompare(b.nom,'fr'));
}
module.exports={classement};
if(require.main===module)console.log(classement([{nom:'Ana',score:5},{nom:'Zoé',score:8}]));
```

## Explication du fonctionnement

`sort()` modifie le tableau sur lequel il est exécuté. Copier d’abord évite ce comportement ; `toSorted()` constitue une alternative moderne quand disponible.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH21-TP05-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const source=[{nom:'Zoé',score:7},{nom:'Ana',score:7},{nom:'Malo',score:9}];
const avant=[...source];const sorted=s.classement(source);
assert.deepEqual(sorted.map(x=>x.nom),['Malo','Ana','Zoé']);
assert.deepEqual(source,avant);assert.notEqual(sorted,source);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/TP/TP 05 - Trier sans modifier la source|Retour au TP]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Parcours du chapitre]]
