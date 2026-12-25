# Corrigé 19-06 — Construire un limiteur en closure

## Stratégie

Utiliser un nombre privé `utilises`; incrémenter uniquement après le retour réussi du callback.

## Solution complète

Copie exécutable : **`Code/CH19-TP06-solution.js`**.

```js
'use strict';
function creerLimiteur(max){
  if(!Number.isInteger(max)||max<=0)throw new RangeError('Quota invalide');
  let utilises=0;
  return {
    executer(fn,...args){
      if(utilises>=max)throw new Error('Quota atteint');
      if(typeof fn!=='function')throw new TypeError('Callback requis');
      const resultat=fn(...args);
      utilises+=1;
      return resultat;
    },
    restant(){return max-utilises;},
    reinitialiser(){utilises=0;}
  };
}
module.exports={creerLimiteur};
if(require.main===module){const l=creerLimiteur(2);console.log(l.executer(x=>x*2,3),l.restant());}
```

## Explication du fonctionnement

Le quota reste privé dans la fabrique ; plusieurs fonctions partagent cet état. Compter uniquement un succès évite de pénaliser une opération avortée.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH19-TP06-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const l=s.creerLimiteur(2);
assert.equal(l.executer(x=>x*2,3),6);assert.equal(l.restant(),1);
assert.throws(()=>l.executer(()=>{throw Error('échec');}),/échec/);assert.equal(l.restant(),1);
assert.equal(l.executer(x=>x+1,3),4);assert.throws(()=>l.executer(()=>1),/Quota/);
l.reinitialiser();assert.equal(l.restant(),2);assert.throws(()=>s.creerLimiteur(0),RangeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/19 - Scope closures et this/TP/TP 06 - Construire un limiteur en closure|Retour au TP]] · [[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Parcours du chapitre]]
