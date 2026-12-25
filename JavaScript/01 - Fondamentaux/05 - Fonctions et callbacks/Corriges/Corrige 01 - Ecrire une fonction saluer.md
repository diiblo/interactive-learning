# Corrigé TP 01 — Ecrire une fonction saluer

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/05 - Fonctions et callbacks/TP/TP 01 - Ecrire une fonction saluer|TP 01]].

## Solution complète

```js
function saluer(prenom) {
  return `Bonjour ${prenom} !`;
}
console.log(saluer("Lina"));
console.log(saluer("Alex"));
```

**Fichier exécutable :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP01-solution.js|CH05-TP01-solution.js]]

## Pourquoi cela fonctionne

Le paramètre `prenom` est propre à chaque appel ; la même fonction traite plusieurs entrées.

## Vérifications

- saluer("Lina") → "Bonjour Lina !"
- saluer("Alex") → "Bonjour Alex !"

## Erreur fréquente

Afficher dans la fonction au lieu de retourner empêche de réutiliser le résultat.

## Réinvestissement

Ajouter une fonction `direAuRevoir` sans modifier `saluer`. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
