# Chapitre 03 — Opérateurs, comparaisons et conditions

> **But :** traduire des règles métier en calculs et en décisions fiables.

## 1. Les opérateurs arithmétiques

```js
console.log(8 + 3);  // 11
console.log(8 - 3);  // 5
console.log(8 * 3);  // 24
console.log(8 / 2);  // 4
console.log(8 % 3);  // 2 : reste de la division
console.log(2 ** 3); // 8 : puissance
```

Les parenthèses clarifient la priorité : `2 + 3 * 4` vaut `14`, mais `(2 + 3) * 4` vaut `20`. La division par zéro ne lance pas nécessairement une exception en JavaScript : `10 / 0` produit `Infinity`.

## 2. Comparaisons : préférer l'égalité stricte

```js
console.log(5 === 5);     // true
console.log("5" === 5);   // false : types différents
console.log("5" == 5);    // true : conversion implicite
console.log(7 !== 3);     // true
console.log(7 >= 7);      // true
```

**Convention de cours :** utiliser `===` et `!==`, sauf intention explicite de convertir les types. D'autres comparaisons : `<`, `>`, `<=`, `>=`.

## 3. Composer des conditions

Les opérateurs logiques sont :

- `&&` : « et » — les deux conditions doivent être vraies.
- `||` : « ou » — au moins une condition doit être vraie.
- `!` : négation.

```js
const age = 20;
const aUnBillet = true;
const peutEntrer = age >= 18 && aUnBillet;
console.log(peutEntrer); // true
```

`&&` et `||` peuvent retourner l'un de leurs opérandes, et pas seulement un booléen. Dans nos premiers exemples, nous les appliquerons à des comparaisons qui produisent des booléens. Ils évaluent de manière **court-circuitée** : si le premier opérande suffit à décider, le second n'est pas évalué.

## 4. Exécuter du code selon une règle

```js
const temperature = 5;
if (temperature < 0) {
  console.log("Gel");
} else if (temperature < 15) {
  console.log("Frais");
} else {
  console.log("Doux");
}
```

L'ordre des branches est important : la première condition vraie est exécutée, puis la chaîne s'arrête. Les accolades délimitent les blocs. Les valeurs aux frontières (`0`, `15`) méritent toujours un test.

## 5. Les valeurs considérées vraies ou fausses

Dans une condition, JavaScript convertit implicitement la valeur en booléen.

Valeurs *falsy* courantes : `false`, `0`, `-0`, `""`, `null`, `undefined` et `NaN`.

```js
const saisie = "0";
if (saisie) {
  console.log("Ce texte n'est pas vide");
}
```

La chaîne `"0"` est **truthy**, malgré sa ressemblance avec le nombre `0`. Pour une règle métier, mieux vaut comparer explicitement que compter sur ces conversions.

## 6. L'opérateur ternaire : pour une décision courte

```js
const stock = 4;
const libelle = stock > 0 ? "En stock" : "Épuisé";
console.log(libelle);
```

Le ternaire `condition ? valeurSiVrai : valeurSiFaux` convient à une alternative simple. Pour plusieurs règles avec validation, préférer un `if / else if / else` lisible.

## 7. Construire une règle métier sans surprise

Exemple : calculer le prix après remise.

```js
const prix = 100;
const tauxRemise = 0.1;
const prixFinal = prix * (1 - tauxRemise);
console.log(prixFinal); // 90
```

Pour accepter une saisie utilisateur, traiter **séparément** : (1) conversion, (2) validation du domaine (`>= 0`), (3) calcul, (4) présentation du résultat. Un calcul qui retourne `NaN` ou `Infinity` ne doit pas être présenté comme une commande valide.

## 8. Cas particuliers à garder en tête

- Tester les bornes : un seuil `>= 18` ne signifie pas `> 18`.
- Ne pas confondre `=` (affectation) et `===` (comparaison).
- `&&` est prioritaire sur `||` ; utiliser des parenthèses si la règle peut être ambiguë.
- `toFixed(2)` produit une **chaîne** destinée à l'affichage, pas un nombre pour poursuivre les calculs.
- Éviter les comparaisons de nombres décimaux après des opérations répétées : `0.1 + 0.2` n'est pas exactement `0.3` en représentation binaire.

## 9. Synthèse

Décrire une règle en français avant de coder aide à choisir les bons opérateurs. Pour chaque condition, tester au moins : **cas normal, cas limite, cas invalide**. Cette méthode prépare les boucles du chapitre 04 et le futur projet TaskLite.
