# Corrigé 19-04 — Comprendre this et bind

## Stratégie

`this` dépend du mode d’appel d’une fonction normale. `.bind(carte)` fixe son contexte.

## Solution complète

Copie exécutable : **`Code/CH19-TP04-solution.js`**.

```js
'use strict';
function creerCarte(nom,role){
  return {
    nom, role,
    presentation(){return `${this.nom} — ${this.role}`;},
    obtenirPresentation(){return this.presentation.bind(this);}
  };
}
module.exports={creerCarte};
if(require.main===module){const c=creerCarte('Lina','dev');console.log(c.presentation(),c.obtenirPresentation()());}
```

## Explication du fonctionnement

Une méthode normale prend son `this` dans la façon dont on l’appelle. `bind` crée une nouvelle fonction dont le contexte est fixé.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH19-TP04-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const c=s.creerCarte('Lina','dev');
assert.equal(c.presentation(),'Lina — dev');
const f=c.obtenirPresentation();assert.equal(f(),'Lina — dev');
assert.equal(s.creerCarte('Noa','QA').presentation(),'Noa — QA');
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/19 - Scope closures et this/TP/TP 04 - Comprendre this et bind|Retour au TP]] · [[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Parcours du chapitre]]
