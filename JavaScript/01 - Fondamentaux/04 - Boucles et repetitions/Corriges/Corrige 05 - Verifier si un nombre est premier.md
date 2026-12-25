# Corrigé TP 05 — Verifier si un nombre est premier

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/04 - Boucles et repetitions/TP/TP 05 - Verifier si un nombre est premier|TP 05]].

## Solution complète

```js
const nombre = 29;
let estPremier = nombre >= 2 && Number.isInteger(nombre);
if (estPremier) {
  for (let diviseur = 2; diviseur * diviseur <= nombre; diviseur++) {
    if (nombre % diviseur === 0) {
      estPremier = false;
      break;
    }
  }
}
console.log(`${nombre} ${estPremier ? "est premier" : "n'est pas premier"}`);
```

**Fichier exécutable :** [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP05-solution.js|CH04-TP05-solution.js]]

## Pourquoi cela fonctionne

Tester jusqu’à `diviseur * diviseur <= nombre` suffit : un nombre composé possède un facteur inférieur ou égal à sa racine carrée.

## Vérifications

- Avec nombre = 2, la réponse est premier.
- Avec nombre = 49, la réponse est non premier.

## Erreur fréquente

Oublier de refuser 0 et 1 conduit à les classer premiers à tort.

## Réinvestissement

Compter le nombre de diviseurs testés avant l’arrêt. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
