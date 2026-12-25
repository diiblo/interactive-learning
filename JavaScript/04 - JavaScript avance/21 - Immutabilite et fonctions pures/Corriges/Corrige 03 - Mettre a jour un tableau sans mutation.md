# Corrigé 21-03 — Mettre a jour un tableau sans mutation

## Stratégie

`[...lignes, item]`, `filter` et `map` retournent des tableaux distincts.

## Solution complète

Copie exécutable : **`Code/CH21-TP03-solution.js`**.

```js
'use strict';
function ajouter(lignes,item){return [...lignes,{...item}];}
function retirer(lignes,id){return lignes.filter(l=>l.id!==id);}
function changerQuantite(lignes,id,quantite){
  if(!Number.isInteger(quantite)||quantite<=0)throw new RangeError('Quantité invalide');
  return lignes.map(l=>l.id===id?{...l,quantite}:l);
}
module.exports={ajouter,retirer,changerQuantite};
if(require.main===module){const l=[{id:'a',quantite:1}];console.log(changerQuantite(l,'a',2),l);}
```

## Explication du fonctionnement

Ces fonctions renvoient un nouvel état au lieu de modifier un état partagé. C’est un principe utile pour UI, tests et historique d’actions.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH21-TP03-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const a=[{id:'a',quantite:1},{id:'b',quantite:3}];
const b=s.ajouter(a,{id:'c',quantite:1});assert.equal(b.length,3);assert.equal(a.length,2);
const c=s.changerQuantite(a,'a',2);assert.equal(a[0].quantite,1);assert.equal(c[0].quantite,2);
assert.equal(c[1],a[1]);assert.deepEqual(s.retirer(a,'b'),[{id:'a',quantite:1}]);
assert.throws(()=>s.changerQuantite(a,'a',0),RangeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/TP/TP 03 - Mettre a jour un tableau sans mutation|Retour au TP]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Parcours du chapitre]]
