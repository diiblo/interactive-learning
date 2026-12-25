# Corrigé 21-04 — Composer un pipeline de calculs purs

## Stratégie

Une fonction pure retourne toujours le même résultat pour les mêmes entrées, sans effet de bord.

## Solution complète

Copie exécutable : **`Code/CH21-TP04-solution.js`**.

```js
'use strict';
function totalPayeCentimes(commandes){
  return commandes
    .filter(c=>c.statut==='payee')
    .reduce((total,c)=>{
      if(!Number.isSafeInteger(c.montantCentimes)||c.montantCentimes<0)throw new RangeError('Montant invalide');
      return total+c.montantCentimes;
    },0);
}
module.exports={totalPayeCentimes};
if(require.main===module)console.log(totalPayeCentimes([{statut:'payee',montantCentimes:500}]));
```

## Explication du fonctionnement

On filtre les commandes utiles, puis on additionne dans `reduce`. Le choix des centimes entiers évite les approximations de représentation binaire des décimales.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH21-TP04-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const a=[{statut:'payee',montantCentimes:500},{statut:'brouillon',montantCentimes:200},{statut:'payee',montantCentimes:150}];
assert.equal(s.totalPayeCentimes(a),650);assert.equal(s.totalPayeCentimes([]),0);
assert.equal(a.length,3);assert.throws(()=>s.totalPayeCentimes([{statut:'payee',montantCentimes:-1}]),RangeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/21 - Immutabilite et fonctions pures/TP/TP 04 - Composer un pipeline de calculs purs|Retour au TP]] · [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/00 - Parcours|Parcours du chapitre]]
