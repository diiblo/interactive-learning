# Corrigé 20-02 — Construire une delegation avec Object.create

## Stratégie

`Object.create(prototype)` crée un nouvel objet dont le prototype est l’objet transmis.

## Solution complète

Copie exécutable : **`Code/CH20-TP02-solution.js`**.

```js
'use strict';
const personnePrototype={saluer(){return `Bonjour ${this.nom}`;}};
function creerEmploye(nom){
  const employe=Object.create(personnePrototype);
  employe.nom=nom;
  return employe;
}
module.exports={personnePrototype,creerEmploye};
if(require.main===module)console.log(creerEmploye('Zoé').saluer());
```

## Explication du fonctionnement

La recherche de propriété suit la chaîne des prototypes : `saluer` n’est pas une propriété propre, mais reste disponible sur l’instance.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH20-TP02-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const a=s.creerEmploye('Zoé');assert.equal(a.saluer(),'Bonjour Zoé');
assert.equal(Object.getPrototypeOf(a),s.personnePrototype);
assert.equal(Object.hasOwn(a,'nom'),true);assert.equal(Object.hasOwn(a,'saluer'),false);
assert.equal(Object.hasOwn(s.personnePrototype,'nom'),false);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/20 - Prototypes classes et heritage/TP/TP 02 - Construire une delegation avec Object.create|Retour au TP]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Parcours du chapitre]]
