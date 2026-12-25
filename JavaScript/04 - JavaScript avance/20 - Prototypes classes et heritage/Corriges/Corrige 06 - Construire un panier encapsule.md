# Corrigé 20-06 — Construire un panier encapsule

## Stratégie

Stocker les lignes dans un champ privé `#lignes`; renvoyer un `map` de copies.

## Solution complète

Copie exécutable : **`Code/CH20-TP06-solution.js`**.

```js
'use strict';
class Panier {
  #lignes=[];
  ajouter(id,prixCentimes,quantite=1){
    if(typeof id!=='string'||!id.trim()||!Number.isInteger(prixCentimes)||prixCentimes<0||!Number.isInteger(quantite)||quantite<=0)throw new RangeError('Ligne invalide');
    const ligne=this.#lignes.find(x=>x.id===id);
    if(ligne){
      if(ligne.prixCentimes!==prixCentimes)throw new Error('Prix différent pour cette référence');
      ligne.quantite+=quantite;
    }else this.#lignes.push({id,prixCentimes,quantite});
  }
  retirer(id){this.#lignes=this.#lignes.filter(x=>x.id!==id);}
  get lignes(){return this.#lignes.map(x=>({...x}));}
  get totalCentimes(){return this.#lignes.reduce((total,x)=>total+x.prixCentimes*x.quantite,0);}
}
module.exports={Panier};
if(require.main===module){const p=new Panier();p.ajouter('a',250,2);console.log(p.totalCentimes);}
```

## Explication du fonctionnement

Une classe protège son état si elle ne retourne pas une référence modifiable. Ici les lignes sont copiées ; la logique de vente reste contrôlée par les méthodes.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH20-TP06-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
const p=new s.Panier();p.ajouter('a',250,2);p.ajouter('a',250,1);p.ajouter('b',100,2);
assert.equal(p.totalCentimes,950);let l=p.lignes;l[0].quantite=999;
assert.equal(p.totalCentimes,950);p.retirer('a');assert.equal(p.totalCentimes,200);
assert.throws(()=>p.ajouter('c',200,0),RangeError);
assert.throws(()=>p.ajouter('b',150,1),Error);
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/20 - Prototypes classes et heritage/TP/TP 06 - Construire un panier encapsule|Retour au TP]] · [[04 - JavaScript avance/20 - Prototypes classes et heritage/00 - Parcours|Parcours du chapitre]]
