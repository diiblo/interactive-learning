# Corrigé TP 06 — Produire un rapport de caisse sur 30 commandes

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/04 - Boucles et repetitions/TP/TP 06 - Produire un rapport de caisse sur 30 commandes|TP 06]].

## Solution complète

```js
const nombreCommandes = 30;
const prixArticle = 12;
let articlesVendus = 0;
let remisesAppliquees = 0;
let recette = 0;
for (let numero = 1; numero <= nombreCommandes; numero++) {
  const quantite = numero % 4 + 1;
  const sousTotal = quantite * prixArticle;
  const avecRemise = numero % 5 === 0;
  const montantFinal = avecRemise ? sousTotal * 0.9 : sousTotal;
  articlesVendus += quantite;
  if (avecRemise) remisesAppliquees++;
  recette += montantFinal;
}
console.log(`Commandes : ${nombreCommandes}`);
console.log(`Articles vendus : ${articlesVendus}`);
console.log(`Remises appliquées : ${remisesAppliquees}`);
console.log(`Recette : ${recette.toFixed(2)} €`);
```

**Fichier exécutable :** [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP06-solution.js|CH04-TP06-solution.js]]

## Pourquoi cela fonctionne

Les compteurs et la recette sont accumulés sur l’ensemble des commandes ; ce programme simule une activité métier à partir de données déterministes.

## Vérifications

- Teste en réduisant à 5 commandes : une seule remise.
- Vérifie manuellement la commande 5 : 2 articles, 24 € avant remise, 21,60 € après.

## Erreur fréquente

Arrondir chaque multiplication trop tôt ou appliquer la remise au total global produit un résultat erroné.

## Réinvestissement

Ajouter une TVA de 20 % sur la recette, clairement séparée de la remise. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
