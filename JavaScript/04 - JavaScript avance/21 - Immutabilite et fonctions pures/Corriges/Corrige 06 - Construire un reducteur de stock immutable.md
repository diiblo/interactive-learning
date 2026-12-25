# Corrigé 21-06 — Construire un reducteur de stock immutable

## Stratégie

Séparer validation, recherche de l’élément et calcul d’un nouvel état avec `map` ou spread.

## Solution complète

Copie exécutable : **`Code/CH21-TP06-solution.js`**.

```js
'use strict';
function appliquerAction(stock,action){
  if(!Array.isArray(stock)||!action||typeof action!=='object')throw new TypeError('État ou action invalide');
  const {type,id,quantite}=action;
  if(typeof id!=='string'||!id.trim()||!Number.isInteger(quantite)||(type==='corriger'?quantite<0:quantite<=0))throw new RangeError('Quantité ou id invalide');
  if(!['ajouter','vendre','corriger'].includes(type))throw new Error('Action inconnue');
  const existant=stock.find(p=>p.id===id);
  if(type==='ajouter'){
    if(existant)return stock.map(p=>p.id===id?{...p,quantite:p.quantite+quantite}:p);
    if(typeof action.nom!=='string'||!action.nom.trim())throw new TypeError('Nom requis');
    return [...stock,{id,nom:action.nom.trim(),quantite}];
  }
  if(!existant)throw new Error('Produit introuvable');
  if(type==='vendre'&&quantite>existant.quantite)throw new RangeError('Stock insuffisant');
  return stock.map(p=>p.id===id?{...p,quantite:type==='vendre'?p.quantite-quantite:quantite}:p);
}
module.exports={appliquerAction};
if(require.main===module){const a=[{id:'a',nom:'Stylo',quantite:2}];console.log(appliquerAction(a,{type:'vendre',id:'a',quantite:1}),a);}
```

## Explication du fonctionnement

Ce réducteur agit comme une fonction d’évolution de l’état. Chaque opération reçoit un état et une action, puis retourne un nouveau tableau, ce qui facilite le rejeu et les tests.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH21-TP06-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const initial=[{id:'a',nom:'Stylo',quantite:2}];
const vente=s.appliquerAction(initial,{type:'vendre',id:'a',quantite:1});
assert.equal(vente[0].quantite,1);assert.equal(initial[0].quantite,2);
const ajout=s.appliquerAction(vente,{type:'ajouter',id:'b',nom:'Classeur',quantite:3});
assert.deepEqual(ajout.map(x=>x.id),['a','b']);
assert.equal(s.appliquerAction(ajout,{type:'corriger',id:'b',quantite:0})[1].quantite,0);
assert.throws(()=>s.appliquerAction(initial,{type:'vendre',id:'a',quantite:3}),RangeError);
assert.throws(()=>s.appliquerAction(initial,{type:'supprimer',id:'a',quantite:1}),/inconnue/);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/TP/TP 06 - Construire un reducteur de stock immutable|Retour au TP]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Parcours du chapitre]]
