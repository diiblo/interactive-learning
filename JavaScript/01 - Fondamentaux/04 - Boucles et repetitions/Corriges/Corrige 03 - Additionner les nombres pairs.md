# Corrigé TP 03 — Additionner les nombres pairs

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/04 - Boucles et repetitions/TP/TP 03 - Additionner les nombres pairs|TP 03]].

## Solution complète

```js
const maximum = 20;
let total = 0;
for (let nombre = 2; nombre <= maximum; nombre += 2) {
  total += nombre;
}
console.log(`Somme des pairs : ${total}`);
```

**Fichier exécutable :** [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP03-solution.js|CH04-TP03-solution.js]]

## Pourquoi cela fonctionne

Le total doit être déclaré *avant* la boucle pour ne pas repartir de zéro à chaque tour.

## Vérifications

- Teste maximum = 2 : résultat 2.
- Teste maximum = 5 : résultat 6.

## Erreur fréquente

Déclarer `let total = 0` à l’intérieur de la boucle fait perdre la somme accumulée.

## Réinvestissement

Calculer la somme des nombres impairs jusqu’à 19. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
