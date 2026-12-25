# Corrigé TP 05 — Identifier une conversion numérique impossible

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/02 - Variables et types/TP/TP 05 - Identifier une conversion numérique impossible|TP 05]].

## Solution complète

```js
const correct = Number("14");
const incorrect = Number("inconnu");
const vide = Number("");
console.log("correct :", correct, Number.isNaN(correct));
console.log("incorrect :", incorrect, Number.isNaN(incorrect));
console.log("vide :", vide, Number.isNaN(vide));
console.log("type incorrect :", typeof incorrect);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP05-solution.js|CH02-TP05-solution.js]]

## Pourquoi cette solution fonctionne

La conversion n’est pas une validation : une chaîne vide devient 0, ce qui n’est pas forcément une saisie autorisée. Les règles de validation viendront au chapitre 03.

## Vérification

Lance `node CH02-TP05-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- `Number("inconnu")` donne `NaN`.
- `Number("")` donne `0`.
- `typeof NaN` vaut `number`, mais `Number.isNaN` détecte le problème.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
