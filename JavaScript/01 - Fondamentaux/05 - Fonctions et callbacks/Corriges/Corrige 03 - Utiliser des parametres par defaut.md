# Corrigé TP 03 — Utiliser des parametres par defaut

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/05 - Fonctions et callbacks/TP/TP 03 - Utiliser des parametres par defaut|TP 03]].

## Solution complète

```js
function fraisLivraison(montant, seuil = 60, frais = 4.5) {
  if (!Number.isFinite(montant) || montant < 0 || !Number.isFinite(seuil) || seuil < 0 || !Number.isFinite(frais) || frais < 0) {
    throw new RangeError("Paramètres de livraison invalides");
  }
  return montant >= seuil ? 0 : frais;
}
console.log(fraisLivraison(25));
console.log(fraisLivraison(60));
console.log(fraisLivraison(25, 20));
```

**Fichier exécutable :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP03-solution.js|CH05-TP03-solution.js]]

## Pourquoi cela fonctionne

Les arguments optionnels évitent de recopier une même constante dans chaque appel.

## Vérifications

- fraisLivraison(0) → 4.5
- fraisLivraison(-1) → RangeError.

## Erreur fréquente

Une valeur fournie explicitement remplace le paramètre par défaut.

## Réinvestissement

Permettre un seuil de livraison offerte différent pour une région. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
