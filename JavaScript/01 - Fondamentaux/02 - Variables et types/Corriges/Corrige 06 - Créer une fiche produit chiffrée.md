# Corrigé TP 06 — Créer une fiche produit chiffrée

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/02 - Variables et types/TP/TP 06 - Créer une fiche produit chiffrée|TP 06]].

## Solution complète

```js
const nom = "Stylo rechargeable";
const prixTexte = "7.20";
const quantite = 4;
const disponible = true;
const prix = Number(prixTexte);
const montant = prix * quantite;
console.log(`Produit : ${nom}`);
console.log(`Quantité : ${quantite}`);
console.log(`Disponible : ${disponible}`);
console.log(`Montant : ${montant.toFixed(2)} €`);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP06-solution.js|CH02-TP06-solution.js]]

## Pourquoi cette solution fonctionne

Une fiche produit prépare le calcul conditionnel du chapitre 03 : les données restent séparées de leur affichage.

## Vérification

Lance `node CH02-TP06-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- Nom, quantité, disponibilité et montant sont affichés.
- Le montant vaut `28.80 €` avec les données initiales.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
