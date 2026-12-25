# Corrigé 19-05 — Pratiquer call apply et bind

## Stratégie

`call(obj,arg1,arg2)` ; `apply(obj,[arg1,arg2])` ; `bind(obj)` retourne une fonction.

## Solution complète

Copie exécutable : **`Code/CH19-TP05-solution.js`**.

```js
'use strict';
function calculerMontant(prix,quantite){
  if(!Number.isFinite(prix)||!Number.isInteger(quantite)||prix<0||quantite<0) throw new RangeError('Données invalides');
  return Number((prix*quantite*(1+this.tva)).toFixed(2));
}
function comparaisonTaxe(prix,quantite){
  const contexte={tva:0.2};
  return {
    call:calculerMontant.call(contexte,prix,quantite),
    apply:calculerMontant.apply(contexte,[prix,quantite]),
    bind:calculerMontant.bind(contexte)(prix,quantite),
  };
}
module.exports={calculerMontant,comparaisonTaxe};
if(require.main===module)console.log(comparaisonTaxe(10,2));
```

## Explication du fonctionnement

Ces trois méthodes ne changent pas le corps de la fonction : elles contrôlent son `this` et la transmission des arguments.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH19-TP05-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
assert.deepEqual(s.comparaisonTaxe(10,2),{call:24,apply:24,bind:24});
assert.deepEqual(s.comparaisonTaxe(0,0),{call:0,apply:0,bind:0});
assert.throws(()=>s.comparaisonTaxe(-1,2),RangeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/19 - Scope closures et this/TP/TP 05 - Pratiquer call apply et bind|Retour au TP]] · [[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Parcours du chapitre]]
