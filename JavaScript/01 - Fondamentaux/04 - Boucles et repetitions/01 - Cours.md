# Chapitre 04 — Boucles et structures répétitives

> **Objectif :** répéter une opération de façon contrôlée, compter des itérations et utiliser `break` et `continue` sans perdre la lisibilité.

## 1. Pourquoi utiliser une boucle ?

Quand un programme doit répéter une action, dupliquer dix fois la même instruction rend la maintenance pénible. Une boucle exprime **ce qui se répète** et **quand cela s’arrête**. Exemple : afficher les numéros de commande de 1 à 3.

```js
for (let numero = 1; numero <= 3; numero++) {
  console.log(`Commande ${numero}`);
}
```

Résultat : `Commande 1`, `Commande 2`, `Commande 3`. La variable `numero` est initialisée une fois ; la condition est réévaluée avant chaque itération ; l’incrément est effectué à la fin de chaque passage.

## 2. La boucle `for` : nombre de tours connu

Forme générale :

```js
for (initialisation; condition; evolution) {
  // corps exécuté tant que condition est vraie
}
```

```js
for (let n = 0; n < 5; n++) {
  console.log(n);
}
```

Affiche `0`, `1`, `2`, `3`, `4`, soit **cinq** lignes. Le test `n < 5` n’inclut pas 5. Un pas peut changer : `n += 2` avance de deux ; `n--` décrémente. Une progression descendante doit avoir une condition compatible :

```js
for (let secondes = 3; secondes >= 0; secondes--) {
  console.log(secondes);
}
```

## 3. Accumuler une somme et compter des événements

Une **variable accumulatrice** doit être créée avant la boucle ; sinon le calcul repart à zéro à chaque itération.

```js
let somme = 0;
for (let nombre = 1; nombre <= 4; nombre++) {
  somme += nombre;
}
console.log(somme); // 10
```

On peut aussi utiliser un compteur : `nombreValides++`. Ne confonds pas la valeur traitée (`nombre`) et le nombre d’éléments traités (`nombreValides`). L’opérateur `%` est pratique pour sélectionner les pairs : `nombre % 2 === 0`.

## 4. La boucle `while` : condition d’arrêt

Lorsque le nombre de tours est inconnu, `while` est souvent plus direct :

```js
let argent = 0;
let mois = 0;
while (argent < 100) {
  argent += 30;
  mois++;
}
console.log(mois);   // 4
console.log(argent); // 120
```

**Invariant :** chaque tour doit rapprocher du moment où la condition sera fausse. Vérifie les données initiales : avec un versement de zéro, l’exemple ne terminerait jamais ! Dans les programmes sensibles, ajoute également une limite de sécurité adaptée.

## 5. `do...while` : exécuter au moins une fois

`do...while` vérifie la condition **après** le premier tour :

```js
let tentative = 0;
do {
  tentative++;
  console.log(`Essai ${tentative}`);
} while (tentative < 2);
```

Ce code affiche deux essais, même si le premier passage doit toujours se produire. Un `while` classique peut en produire zéro si la condition est fausse dès le départ.

## 6. `break` et `continue`

`break` quitte la boucle ; `continue` passe directement au tour suivant.

```js
for (let n = 1; n <= 6; n++) {
  if (n === 2) continue; // on ignore 2
  if (n === 5) break;    // on s'arrête avant 5
  console.log(n);        // 1, 3, 4
}
```

Utilise ces instructions pour clarifier une règle, pas pour transformer une boucle courte en labyrinthe. Dans une boucle imbriquée, elles agissent sur la boucle la plus proche.

## 7. Attention aux erreurs fréquentes

- **Décalage d’une unité :** `<= 10` inclut 10 ; `< 10` l’exclut.
- **Boucle infinie :** compteur non incrémenté, ou mauvaise condition.
- **Accumulateur réinitialisé :** `let somme = 0` doit être en dehors de la boucle.
- **Calculs décimaux :** `toFixed(2)` retourne une chaîne ; garde les nombres pendant les calculs.
- **Boucle trop coûteuse :** évite les tours inutiles ; pour tester un nombre premier, on peut s’arrêter à sa racine carrée.

## 8. Choisir la bonne boucle

| Besoin | Choix naturel |
|---|---|
| Faire exactement dix tentatives | `for` |
| Continuer jusqu’à atteindre un seuil | `while` |
| Effectuer au moins un contrôle | `do...while` |
| Interrompre une recherche dès qu’un élément convient | `break` |
| Ignorer des cas particuliers | `continue` |

Dans ce chapitre, nous ne manipulons pas encore de tableaux : les données sont volontairement des nombres et des règles simples. Les tableaux arrivent au chapitre 06.

## 9. Méthode de vérification

Avant d’exécuter, prédis **le premier tour**, **le dernier tour** et **le nombre de tours**. Essaie les bornes 0, 1 et une petite valeur ; une boucle correcte doit donner un comportement prévisible. Passe ensuite à la [[01 - Fondamentaux/04 - Boucles et repetitions/02 - Demonstration|démonstration]] et aux six TP.
