# Démonstration — Une fiche produit typée et lisible

Crée `fiche.js` :

```js
const nom = "Carnet A5";
const prixTexte = "8.90";
let quantite = 2;
const disponible = true;

const prix = Number(prixTexte);
const montant = prix * quantite;
console.log(`Produit : ${nom}`);
console.log(`Quantité : ${quantite}`);
console.log(`Disponible : ${disponible}`);
console.log(`Montant : ${montant.toFixed(2)} €`);

quantite = 3;
console.log(`Nouveau montant : ${(prix * quantite).toFixed(2)} €`);
```

Lance `node fiche.js`, puis explique la différence entre `prixTexte` et `prix`. Modifie `prixTexte` en `"huit"` : le résultat devient `NaN`. Vérifie cela à l'aide de `Number.isNaN(prix)`. Le chapitre 03 ajoutera une branche `if` pour refuser la saisie invalide.

**À retenir :** les données externes arrivent souvent sous forme de texte ; la conversion doit précéder le calcul.
