# Corrigé 20-05 — Heriter et personnaliser une methode

## Stratégie

`super()` doit être appelé dans le constructeur de la classe fille avant toute utilisation de `this`.

## Solution complète

Copie exécutable : **`Code/CH20-TP05-solution.js`**.

```js
'use strict';
class Utilisateur {
  constructor(nom){
    if(typeof nom!=='string'||!nom.trim())throw new TypeError('Nom requis');
    this.nom=nom.trim();
  }
  decrire(){return this.nom;}
}
class Administrateur extends Utilisateur {
  constructor(nom,domaine){
    super(nom);
    if(typeof domaine!=='string'||!domaine.trim())throw new TypeError('Domaine requis');
    this.domaine=domaine.trim();
  }
  decrire(){return `${super.decrire()} [admin : ${this.domaine}]`;}
}
module.exports={Utilisateur,Administrateur};
if(require.main===module)console.log(new Administrateur('Sam','audit').decrire());
```

## Explication du fonctionnement

`extends` exprime une spécialisation. La méthode de l’enfant est prioritaire et `super` permet de réutiliser le comportement parent.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH20-TP05-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const admin=new s.Administrateur('Sam','audit');
assert.equal(admin.decrire(),'Sam [admin : audit]');
assert.equal(new s.Utilisateur('Nia').decrire(),'Nia');
assert.equal(admin instanceof s.Utilisateur,true);
assert.throws(()=>new s.Administrateur('Sam',''),TypeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/20 - Prototypes classes et heritage/TP/TP 05 - Heriter et personnaliser une methode|Retour au TP]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Parcours du chapitre]]
