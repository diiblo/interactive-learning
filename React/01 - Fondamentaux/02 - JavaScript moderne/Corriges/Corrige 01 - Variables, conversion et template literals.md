# Corrigé du TP 01 — Variables, conversion et template literals

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/02 - JavaScript moderne/TP/TP 01 - Variables, conversion et template literals|retour à l’énoncé]].

## Solution de référence

**`tp01.mjs`**

```js
const prenom = 'Mina';
const pointsSaisis = '12';
const bonus = 8;
const points = Number(pointsSaisis) + bonus;
console.log(`${prenom} possède ${points} points`);
```

Exécution : `node tp01.mjs`. Sortie : `Mina possède 20 points`.

Si `pointsSaisis` devient `'0'`, la sortie sera `Mina possède 8 points`.

## Pourquoi cette solution ?

Sans conversion, `"12" + 8` donne la chaîne `"128"`. `const` est approprié parce qu’aucune variable n’est réaffectée.

## Test et variante

Ajoute `console.log(typeof points)` : le résultat doit être `number`.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
