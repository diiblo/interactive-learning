# Démonstration guidée — Transformer un panier sans mutation

**Objectif :** mettre à jour une liste de produits tout en gardant une version précédente intacte.

## Étape 1 — Préparer l'état

```js
const avant=[{id:'stylo',quantite:1},{id:'classeur',quantite:2}];
```

## Étape 2 — Modifier sans toucher à la source

```js
const apres=avant.map(ligne =>
  ligne.id==='stylo'?{...ligne,quantite:ligne.quantite+1}:ligne
);
console.log(avant[0].quantite); // 1
console.log(apres[0].quantite); // 2
```

## Étape 3 — Retirer une ligne

```js
const sansClasseur=apres.filter(ligne=>ligne.id!=='classeur');
console.log(sansClasseur.length); // 1
console.log(avant.length); // 2
```

## Étape 4 — Calculer un total par une fonction pure

```js
const prix={stylo:250,classeur:500};
function totalPanier(lignes){
  return lignes.reduce((t,l)=>t+prix[l.id]*l.quantite,0);
}
console.log(totalPanier(apres)); // 1500 centimes
```

Le total se calcule à partir des données d'entrée. Pour une pureté stricte, **passer aussi `prix` en argument** plutôt que de dépendre d'une variable extérieure susceptible de changer.

## Étape 5 — Vérifier l'absence de mutation

```js
const source=Object.freeze([{id:'a',quantite:1}]);
const copie=source.map(x=>({...x,quantite:2}));
console.log(copie,source);
```

`Object.freeze` est superficiel ; le vrai critère reste le fait de **construire un nouvel état**.

**Enchaîner :** [[04 - JavaScript avance/21 - Immutabilite et fonctions pures/TP/TP 01 - Comparer copie et reference|TP 21-01]].
