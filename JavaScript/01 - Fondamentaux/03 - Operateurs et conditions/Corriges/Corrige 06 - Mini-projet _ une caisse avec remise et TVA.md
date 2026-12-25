# Corrigé TP 06 — Mini-projet : une caisse avec remise et TVA

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/03 - Operateurs et conditions/TP/TP 06 - Mini-projet : une caisse avec remise et TVA|TP 06]].

## Solution complète

```js
const prixTexte = "25";
const quantiteTexte = "4";
const codePromo = "BIENVENUE";
const prix = Number(prixTexte);
const quantite = Number(quantiteTexte);
if (
  prixTexte.trim() === "" || quantiteTexte.trim() === "" ||
  !Number.isFinite(prix) || !Number.isFinite(quantite) ||
  prix < 0 || !Number.isInteger(quantite) || quantite <= 0
) {
  console.log("Saisie invalide");
} else {
  const sousTotal = prix * quantite;
  const remise = (codePromo === "BIENVENUE" && sousTotal >= 80) ? sousTotal * 0.1 : 0;
  const totalHT = sousTotal - remise;
  const tva = totalHT * 0.2;
  const totalTTC = totalHT + tva;
  const livraison = totalTTC >= 100 ? "Livraison offerte" : "Livraison : 5 €";
  console.log(`Sous-total : ${sousTotal.toFixed(2)} €`);
  console.log(`Remise : ${remise.toFixed(2)} €`);
  console.log(`Total HT : ${totalHT.toFixed(2)} €`);
  console.log(`TVA : ${tva.toFixed(2)} €`);
  console.log(`TTC : ${totalTTC.toFixed(2)} €`);
  console.log(livraison);
}
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP06-solution.js|CH03-TP06-solution.js]]

## Pourquoi cette solution fonctionne

Le code sépare quatre décisions : valider, accorder une remise, calculer la taxe, choisir la livraison. **Pédagogique :** cette mini-caisse n’est pas un moteur de facturation, car les décimaux JavaScript ne garantissent pas les arrondis légaux.

## Vérification

Lance `node CH03-TP06-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- 25 × 4 avec promo → sous-total 100 €, remise 10 €, HT 90 €, TVA 18 €, TTC 108 €, livraison offerte.
- Les entrées négatives, non finies ou les quantités non entières sont refusées.
- La promo sous le seuil de 80 € n’applique aucune remise.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
