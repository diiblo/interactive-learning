# Corrigé TP 02 — Observer cinq types de valeurs

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/02 - Variables et types/TP/TP 02 - Observer cinq types de valeurs|TP 02]].

## Solution complète

```js
const titre = "JavaScript";
const edition = 2026;
const actif = true;
const absence = null;
let inconnu;
console.log("titre :", typeof titre);
console.log("edition :", typeof edition);
console.log("actif :", typeof actif);
console.log("absence :", typeof absence);
console.log("inconnu :", typeof inconnu);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP02-solution.js|CH02-TP02-solution.js]]

## Pourquoi cette solution fonctionne

La réponse `object` de `typeof null` est une particularité ancienne du langage ; elle ne signifie pas qu’on puisse utiliser `null` comme un objet.

## Vérification

Lance `node CH02-TP02-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- Les résultats incluent string, number, boolean, object et undefined.
- Tu précises que la valeur `null` reste une absence intentionnelle de valeur.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
