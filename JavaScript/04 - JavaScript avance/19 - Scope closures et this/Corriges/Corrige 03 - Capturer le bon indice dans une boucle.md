# Corrigé 19-03 — Capturer le bon indice dans une boucle

## Stratégie

Utilise `let` ou le paramètre de `map` ; évite `var` partagé par toute la boucle.

## Solution complète

Copie exécutable : **`Code/CH19-TP03-solution.js`**.

```js
'use strict';
function fabriquerActions(titres) {
  const actions=[];
  for(let index=0; index<titres.length; index+=1){
    actions.push(()=>({index,titre:titres[index]}));
  }
  return actions;
}
module.exports={fabriquerActions};
if(require.main===module) console.log(fabriquerActions(['A','B']).map(f=>f()));
```

## Explication du fonctionnement

`let index` crée une liaison propre à chaque itération. Une boucle avec `var` fait capturer une même variable et donne souvent l’indice final partout.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH19-TP03-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const titres=['A','B','C'], actions=s.fabriquerActions(titres);
assert.deepEqual(actions.map(f=>f()),[{index:0,titre:'A'},{index:1,titre:'B'},{index:2,titre:'C'}]);
assert.deepEqual(titres,['A','B','C']);assert.deepEqual(s.fabriquerActions([]),[]);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/19 - Scope closures et this/TP/TP 03 - Capturer le bon indice dans une boucle|Retour au TP]] · [[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Parcours du chapitre]]
