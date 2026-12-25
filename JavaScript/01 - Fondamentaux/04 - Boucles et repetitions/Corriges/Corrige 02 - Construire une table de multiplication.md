# Corrigé TP 02 — Construire une table de multiplication

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/04 - Boucles et repetitions/TP/TP 02 - Construire une table de multiplication|TP 02]].

## Solution complète

```js
const table = 7;
for (let multiplicateur = 1; multiplicateur <= 10; multiplicateur++) {
  console.log(`${table} x ${multiplicateur} = ${table * multiplicateur}`);
}
```

**Fichier exécutable :** [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP02-solution.js|CH04-TP02-solution.js]]

## Pourquoi cela fonctionne

Un seul bloc calcule et affiche dix multiplications ; on évite dix lignes répétées à la main.

## Vérifications

- Modifie `table` en 3 et observe les résultats.
- Le calcul et l’affichage utilisent le compteur courant.

## Erreur fréquente

Ne pas modifier la constante `table` pendant la boucle.

## Réinvestissement

N’afficher que les multiplicateurs pairs. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
