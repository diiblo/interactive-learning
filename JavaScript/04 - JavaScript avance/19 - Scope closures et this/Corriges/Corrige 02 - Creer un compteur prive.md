# Corrigé 19-02 — Creer un compteur prive

## Stratégie

Déclare `let courant = depart` dans la fabrique, puis renvoie un objet de fonctions.

## Solution complète

Copie exécutable : **`Code/CH19-TP02-solution.js`**.

```js
'use strict';
function creerCompteur(depart = 0, pas = 1) {
  if (!Number.isFinite(depart) || !Number.isFinite(pas) || pas <= 0) {
    throw new RangeError('Paramètres numériques invalides');
  }
  let courant = depart;
  return {
    incrementer() { courant += pas; return courant; },
    decrementer() { courant -= pas; return courant; },
    valeur() { return courant; },
    reinitialiser() { courant = depart; return courant; },
  };
}
module.exports={creerCompteur};
if(require.main===module){const c=creerCompteur(10,2);console.log(c.incrementer(),c.decrementer(),c.valeur());}
```

## Explication du fonctionnement

Les méthodes renvoyées lisent toutes le même `courant` de leur fabrique. Deux appels à la fabrique créent deux environnements indépendants.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH19-TP02-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const a=s.creerCompteur(10,2), b=s.creerCompteur(0,1);
assert.equal(a.incrementer(),12); assert.equal(a.decrementer(),10);
assert.equal(b.valeur(),0); assert.equal(a.reinitialiser(),10);
assert.throws(()=>s.creerCompteur(0,0),RangeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/19 - Scope closures et this/TP/TP 02 - Creer un compteur prive|Retour au TP]] · [[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Parcours du chapitre]]
