# Corrigé 20-01 — Partager une methode via prototype

## Stratégie

La méthode ne doit pas être recréée dans le constructeur.

## Solution complète

Copie exécutable : **`Code/CH20-TP01-solution.js`**.

```js
'use strict';
function Produit(nom,prix){
  if(typeof nom!=='string'||!nom.trim()||!Number.isFinite(prix)||prix<0)throw new RangeError('Produit invalide');
  this.nom=nom.trim();this.prix=prix;
}
Produit.prototype.description=function(){return `${this.nom} : ${this.prix.toFixed(2)} €`;};
module.exports={Produit};
if(require.main===module)console.log(new Produit('Stylo',2).description());
```

## Explication du fonctionnement

Les instances possèdent leurs données, mais résolvent la méthode dans leur prototype partagé. On économise une nouvelle fonction par instance.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH20-TP01-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const a=new s.Produit('Stylo',2),b=new s.Produit('Classeur',3);
assert.equal(a.description(),'Stylo : 2.00 €');
assert.equal(a.description,b.description);
assert.equal(b.description(),'Classeur : 3.00 €');assert.throws(()=>new s.Produit(' ',2),RangeError);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/20 - Prototypes classes et heritage/TP/TP 01 - Partager une methode via prototype|Retour au TP]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Parcours du chapitre]]
