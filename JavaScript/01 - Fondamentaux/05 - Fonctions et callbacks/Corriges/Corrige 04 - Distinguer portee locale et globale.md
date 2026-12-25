# Corrigé TP 04 — Distinguer portee locale et globale

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/05 - Fonctions et callbacks/TP/TP 04 - Distinguer portee locale et globale|TP 04]].

## Solution complète

```js
const tauxTVA = 0.2;
function montantTTC(montantHT) {
  const taxe = montantHT * tauxTVA;
  return montantHT + taxe;
}
console.log(montantTTC(100));
```

**Fichier exécutable :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP04-solution.js|CH05-TP04-solution.js]]

## Pourquoi cela fonctionne

Cette séparation aide à raisonner sur ce que chaque fonction lit et produit.

## Vérifications

- montantTTC(50) → 60.
- Pourquoi est-ce risqué de modifier `tauxTVA` dans plusieurs endroits ?

## Erreur fréquente

Confondre paramètre (`montantHT`) et variable globale mène à des dépendances cachées.

## Réinvestissement

Transformer `tauxTVA` en paramètre avec une valeur par défaut. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
