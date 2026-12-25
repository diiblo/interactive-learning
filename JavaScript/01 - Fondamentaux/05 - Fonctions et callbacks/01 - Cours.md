# Chapitre 05 — Fonctions, paramètres, portée et callbacks

> **Objectif :** découper un programme en fonctions réutilisables, savoir ce qu’une fonction reçoit et retourne, puis utiliser un callback synchrone.

## 1. À quoi sert une fonction ?

Une fonction représente une action ou un calcul **nommé**. Plutôt que de copier la formule du TTC à chaque endroit, écris-la une fois :

```js
function calculerTTC(prixHT) {
  return prixHT * 1.2;
}
console.log(calculerTTC(50)); // 60
console.log(calculerTTC(80)); // 96
```

`prixHT` est un **paramètre** ; `50` est un **argument**. Le nom de la fonction exprime son intention. Une fonction utile est courte, fait une chose identifiable et précise les cas invalides.

## 2. `return` n’est pas `console.log`

```js
function doubler(nombre) {
  return nombre * 2;
}
const resultat = doubler(4);
console.log(resultat + 1); // 9
```

`return` rend la valeur utilisable par l’appelant et termine l’exécution de la fonction. `console.log` affiche, mais n’est pas une valeur de retour. Sans `return` explicite, une fonction retourne `undefined`.

## 3. Paramètres et valeurs par défaut

```js
function saluer(nom = "visiteur") {
  return `Bonjour ${nom}`;
}
console.log(saluer());        // Bonjour visiteur
console.log(saluer("Noa"));   // Bonjour Noa
```

Le paramètre par défaut est utilisé si l’argument est omis ou s’il vaut `undefined` ; ce n’est pas la même chose que passer `null` ou une chaîne vide. Fais valider les valeurs si le calcul le nécessite.

## 4. Déclaration, expression et flèche

```js
function addition(a, b) { return a + b; }
const soustraction = function (a, b) { return a - b; };
const multiplication = (a, b) => a * b;
```

Les trois formes sont valides. La syntaxe fléchée est pratique pour de petits callbacks ; elle ne possède pas son propre `this` (nous l’étudierons plus tard). Une déclaration de fonction peut être appelée avant sa position dans un même scope ; une fonction stockée dans `const` ne l’est pas avant son initialisation.

## 5. Portée : qui voit quelle variable ?

```js
const devise = "EUR"; // scope extérieur
function afficherPrix(prix) {
  const message = `${prix} ${devise}`; // variable locale
  return message;
}
console.log(afficherPrix(15));
// console.log(message); // ReferenceError, variable locale
```

`let` et `const` ont une portée de bloc. Une fonction peut lire une variable accessible dans son environnement ; cependant, lui passer explicitement les données nécessaires rend les dépendances plus claires. Les **closures** seront détaillées au chapitre 19.

## 6. Éviter les effets de bord inutiles

```js
function montantApresRemise(prix, pourcentage) {
  return prix * (1 - pourcentage / 100);
}
```

Cette fonction n’écrit rien dans un fichier, ne modifie pas une variable globale et ne touche pas la console : pour les mêmes arguments, elle rend le même résultat. Cela facilite les tests. À l’inverse, modifier une variable globale pendant un calcul peut surprendre l’appelant.

## 7. Valider les entrées d’une fonction

Un calcul métier doit refuser les entrées incohérentes :

```js
function prixAvecTaxe(prix, taux = 0.2) {
  if (!Number.isFinite(prix) || prix < 0) {
    throw new RangeError("Prix invalide");
  }
  if (!Number.isFinite(taux) || taux < 0) {
    throw new RangeError("Taux invalide");
  }
  return prix * (1 + taux);
}
```

`throw` provoque une erreur que l’appelant pourra traiter ultérieurement. Ne transforme pas silencieusement une entrée invalide en zéro : l’utilisateur risque de prendre le résultat pour un prix correct.

## 8. Callback : une fonction transmise à une autre

```js
function appliquer(a, b, operation) {
  return operation(a, b);
}
function additionner(a, b) { return a + b; }
console.log(appliquer(2, 3, additionner)); // 5
```

On passe **`additionner` sans parenthèses** : ce n’est pas encore le moment de l’exécuter. `appliquer` choisit quand appeler le callback. Dans cet exemple, l’exécution est synchrone ; un callback **n’est pas automatiquement asynchrone**.

## 9. Stratégie pour écrire un programme fiable

Découpe en étapes : **valider → calculer → retourner → afficher à l’extérieur**. Chaque fonction doit accepter des arguments explicites. Teste une valeur ordinaire, une borne et une valeur invalide. Les taux de remise sont représentés ici entre 0 et 1 (`0.2` = 20 %), pas entre 0 et 100.

## 10. À retenir

Une fonction est un contrat entre ce qu’elle reçoit, ce qu’elle effectue et ce qu’elle retourne. Les six TP aboutissent à un mini-devis organisé en fonctions indépendantes. Les structures de données collectives seront traitées au chapitre 06.
