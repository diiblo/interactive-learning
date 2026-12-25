# Corrigé 20-04 — Encapsuler un solde avec champ prive

## Stratégie

Un champ `#solde` n’est accessible que dans le corps de la classe, contrairement à `_solde`.

## Solution complète

Copie exécutable : **`Code/CH20-TP04-solution.js`**.

```js
'use strict';
class Compte {
  #solde;
  constructor(soldeInitial=0){
    if(!Number.isFinite(soldeInitial)||soldeInitial<0)throw new RangeError('Solde initial invalide');
    this.#solde=soldeInitial;
  }
  crediter(montant){this.#verifierMontant(montant);this.#solde+=montant;return this.#solde;}
  debiter(montant){
    this.#verifierMontant(montant);
    if(montant>this.#solde)throw new RangeError('Solde insuffisant');
    this.#solde-=montant;return this.#solde;
  }
  #verifierMontant(m){if(!Number.isFinite(m)||m<=0)throw new RangeError('Montant invalide');}
  get solde(){return this.#solde;}
}
module.exports={Compte};
if(require.main===module){const c=new Compte(20);c.debiter(5);console.log(c.solde);}
```

## Explication du fonctionnement

Les champs privés `#` sont vérifiés par la syntaxe du langage ; `Object.keys(compte)` ne les expose pas. Le contrôle métier appartient à la classe.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH20-TP04-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const c=new s.Compte(20);assert.equal(c.debiter(5),15);
assert.equal(c.crediter(2),17);assert.throws(()=>c.debiter(100),RangeError);
assert.equal(c.solde,17);assert.equal(Object.hasOwn(c,'#solde'),false);
assert.throws(()=>c.crediter(-3),RangeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/20 - Prototypes classes et heritage/TP/TP 04 - Encapsuler un solde avec champ prive|Retour au TP]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Parcours du chapitre]]
