# Corrigé TP 05 — Passer une fonction en callback

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/05 - Fonctions et callbacks/TP/TP 05 - Passer une fonction en callback|TP 05]].

## Solution complète

```js
function executerOperation(a, b, operation) {
  if (typeof operation !== "function") throw new TypeError("Callback attendu");
  return operation(a, b);
}
function addition(a, b) { return a + b; }
function multiplication(a, b) { return a * b; }
console.log(executerOperation(5, 3, addition));
console.log(executerOperation(5, 3, multiplication));
```

**Fichier exécutable :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP05-solution.js|CH05-TP05-solution.js]]

## Pourquoi cela fonctionne

Le callback permet de faire varier le comportement d’une fonction sans dupliquer son cadre d’exécution.

## Vérifications

- executerOperation(2, 4, addition) → 6.
- Que produirait `executerOperation(5, 3, addition())` ?

## Erreur fréquente

Ne pas écrire `addition()` dans les arguments : cela exécute trop tôt la fonction.

## Réinvestissement

Ajouter une fonction `soustraction`. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
