# Corrigé TP 04 — Convertir un prix reçu comme texte

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/02 - Variables et types/TP/TP 04 - Convertir un prix reçu comme texte|TP 04]].

## Solution complète

```js
const prixTexte = "12.50";
const quantiteTexte = "3";
console.log("Sans conversion :", prixTexte + quantiteTexte);
const prix = Number(prixTexte);
const quantite = Number(quantiteTexte);
const total = prix * quantite;
console.log(`Total : ${total.toFixed(2)} €`);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP04-solution.js|CH02-TP04-solution.js]]

## Pourquoi cette solution fonctionne

Le piège est de mélanger les types. La conversion explicite précède l’opération et `toFixed` vient à la fin pour l’affichage.

## Vérification

Lance `node CH02-TP04-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- Tu observes d’abord la concaténation `12.503`.
- Le total numérique vaut 37.5, affiché `37.50 €`.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
