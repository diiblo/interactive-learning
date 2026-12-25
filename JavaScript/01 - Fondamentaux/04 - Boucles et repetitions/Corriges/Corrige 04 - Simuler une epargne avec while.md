# Corrigé TP 04 — Simuler une epargne avec while

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/04 - Boucles et repetitions/TP/TP 04 - Simuler une epargne avec while|TP 04]].

## Solution complète

```js
const objectif = 500;
const versement = 75;
let epargne = 0;
let mois = 0;
if (!Number.isFinite(versement) || versement <= 0 || !Number.isFinite(objectif) || objectif < 0) {
  console.log("Paramètres invalides");
} else {
  while (epargne < objectif) {
    epargne += versement;
    mois++;
  }
  console.log(`Objectif atteint en ${mois} mois : ${epargne} €`);
}
```

**Fichier exécutable :** [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP04-solution.js|CH04-TP04-solution.js]]

## Pourquoi cela fonctionne

Un `while` convient lorsque le nombre de répétitions dépend d’une condition, non d’un nombre de tours fixé.

## Vérifications

- Avec objectif = 150 et versement = 75, il faut 2 mois.
- Avec objectif = 0, il faut 0 mois.

## Erreur fréquente

Une condition qui ne devient jamais fausse entraîne une boucle sans fin.

## Réinvestissement

Afficher aussi la part du dernier versement qui dépasse l’objectif. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
