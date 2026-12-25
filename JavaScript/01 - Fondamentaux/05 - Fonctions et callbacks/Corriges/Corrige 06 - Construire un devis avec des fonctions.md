# Corrigé TP 06 — Construire un devis avec des fonctions

> **À lire après ton essai.** Retourner au [[01 - Fondamentaux/05 - Fonctions et callbacks/TP/TP 06 - Construire un devis avec des fonctions|TP 06]].

## Solution complète

```js
function calculerSousTotal(prix, quantite) {
  if (!Number.isFinite(prix) || prix < 0 || !Number.isInteger(quantite) || quantite <= 0) {
    throw new RangeError("Prix ou quantité invalide");
  }
  return prix * quantite;
}
function appliquerRemise(montant, taux) {
  if (!Number.isFinite(montant) || montant < 0 || !Number.isFinite(taux) || taux < 0 || taux > 1) {
    throw new RangeError("Montant ou taux de remise invalide");
  }
  return montant * (1 - taux);
}
function calculerTTC(montantHT, tauxTVA = 0.2) {
  if (!Number.isFinite(montantHT) || montantHT < 0 || !Number.isFinite(tauxTVA) || tauxTVA < 0 || tauxTVA > 1) {
    throw new RangeError("HT ou TVA invalide");
  }
  return montantHT * (1 + tauxTVA);
}
function totalDevis(prix, quantite, tauxRemise) {
  const sousTotal = calculerSousTotal(prix, quantite);
  const montantRemise = appliquerRemise(sousTotal, tauxRemise);
  return calculerTTC(montantRemise);
}
console.log(`Total TTC : ${totalDevis(35, 3, 0.1).toFixed(2)} €`);
```

**Fichier exécutable :** [[01 - Fondamentaux/05 - Fonctions et callbacks/Code/CH05-TP06-solution.js|CH05-TP06-solution.js]]

## Pourquoi cela fonctionne

Une décomposition en petites fonctions rend le calcul plus facile à tester et à modifier.

## Vérifications

- totalDevis(100, 1, 0) → 120
- totalDevis(35, 0, .1) → erreur.

## Erreur fréquente

Ne pas appliquer la TVA au sous-total avant la remise.

## Réinvestissement

Ajouter un `calculerFraisLivraison` et un total final. Essaie d’abord dans une copie de ton fichier de départ, puis confronte les résultats.
