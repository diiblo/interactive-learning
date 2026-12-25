# Corrigé 20-03 — Modeliser un livre avec class

## Stratégie

Le getter s’écrit `get identite(){...}`, sans parenthèses lors de sa lecture.

## Solution complète

Copie exécutable : **`Code/CH20-TP03-solution.js`**.

```js
'use strict';
class Livre {
  constructor(titre,auteur){
    if(typeof titre!=='string'||!titre.trim()||typeof auteur!=='string'||!auteur.trim())throw new TypeError('Champs requis');
    this.titre=titre.trim();this.auteur=auteur.trim();
  }
  decrire(){return `${this.titre} — ${this.auteur}`;}
  get identite(){return `${this.titre} (${this.auteur})`;}
}
module.exports={Livre};
if(require.main===module)console.log(new Livre('Dune','Herbert').identite);
```

## Explication du fonctionnement

Une `class` est une syntaxe pratique construite sur le mécanisme de prototypes. Le getter exprime une donnée dérivée, calculée à la demande.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH20-TP03-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const l=new s.Livre(' Dune ',' Herbert ');
assert.equal(l.decrire(),'Dune — Herbert');assert.equal(l.identite,'Dune (Herbert)');
assert.throws(()=>new s.Livre('','A'),TypeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/20 - Prototypes classes et heritage/TP/TP 03 - Modeliser un livre avec class|Retour au TP]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Parcours du chapitre]]
