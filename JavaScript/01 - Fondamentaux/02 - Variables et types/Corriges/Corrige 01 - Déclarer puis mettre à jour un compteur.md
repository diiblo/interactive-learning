# Corrigé TP 01 — Déclarer puis mettre à jour un compteur

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/02 - Variables et types/TP/TP 01 - Déclarer puis mettre à jour un compteur|TP 01]].

## Solution complète

```js
const objectif = 10;
let progression = 3;
progression += 2;
console.log("Progression :", progression);
console.log("Reste :", objectif - progression);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP01-solution.js|CH02-TP01-solution.js]]

## Pourquoi cette solution fonctionne

`objectif` ne change pas, tandis que `progression` est réaffectée. L’expression restante est calculée à partir des deux valeurs.

## Vérification

Lance `node CH02-TP01-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- La progression finale vaut 5.
- Il reste 5 unités.
- L’objectif est déclaré avec `const`.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
