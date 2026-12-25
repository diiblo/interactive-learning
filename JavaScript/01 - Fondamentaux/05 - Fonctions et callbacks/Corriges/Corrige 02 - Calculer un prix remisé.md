# Corrigé TP 02 — Calculer un prix remisé

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/05 - Fonctions et callbacks/TP/TP 02 - Calculer un prix remisé|TP 02]].

## Solution complète

```js
function prixApresRemise(prix, taux) {
  if (!Number.isFinite(prix) || prix < 0 || !Number.isFinite(taux) || taux < 0 || taux > 1) {
    throw new RangeError("Prix ou taux invalide");
  }
  return prix * (1 - taux);
}
console.log(prixApresRemise(80, 0.25));
console.log(prixApresRemise(100, 0));
```

**Fichier exécutable :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP02-solution.js|CH05-TP02-solution.js]]

## Pourquoi cela fonctionne

La fonction n’écrit rien dans la console ; on peut la réutiliser ailleurs sans effet secondaire.

## Vérifications

- prixApresRemise(30, 1) → 0
- prixApresRemise(30, 1.2) → erreur.

## Erreur fréquente

Ne pas confondre un taux 0.25 avec 25.

## Réinvestissement

Ajouter une règle de plafond à 50 %. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
