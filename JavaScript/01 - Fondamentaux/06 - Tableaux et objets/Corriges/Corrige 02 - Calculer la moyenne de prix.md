# Corrigé TP 02 — Calculer la moyenne de prix

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/06 - Tableaux et objets/TP/TP 02 - Calculer la moyenne de prix|TP 02]].

## Solution complète

```js
const prix = [12.5, 8, 4.5];
let somme = 0;
for (const prixUnitaire of prix) {
  somme += prixUnitaire;
}
if (prix.length === 0) {
  console.log("Aucun prix");
} else {
  console.log(`Somme : ${somme.toFixed(2)} €`);
  console.log(`Moyenne : ${(somme / prix.length).toFixed(2)} €`);
}
```

**Fichier exécutable :** [[01 - Fondamentaux/06 - Tableaux et objets/Code/CH06-TP02-solution.js|CH06-TP02-solution.js]]

## Pourquoi cela fonctionne

Une moyenne combine une accumulation et un comptage, déjà vus au chapitre 04.

## Vérifications

- Avec [5, 5], la moyenne est 5.00.
- Avec [], aucune division n’a lieu.

## Erreur fréquente

Diviser par `prix.length` quand il vaut zéro donne `NaN`.

## Réinvestissement

Calculer aussi le prix maximum sans `Math.max(...prix)`. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
