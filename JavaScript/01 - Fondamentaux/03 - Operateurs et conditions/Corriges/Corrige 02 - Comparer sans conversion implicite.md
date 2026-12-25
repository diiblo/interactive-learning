# Corrigé TP 02 — Comparer sans conversion implicite

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/03 - Operateurs et conditions/TP/TP 02 - Comparer sans conversion implicite|TP 02]].

## Solution complète

```js
const ageTexte = "18";
const ageNombre = 18;
console.log("égalité souple :", ageTexte == ageNombre);
console.log("égalité stricte :", ageTexte === ageNombre);
console.log("différence stricte :", ageTexte !== ageNombre);
console.log("18 autorisé :", 18 >= 18);
console.log("17 autorisé :", 17 >= 18);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP02-solution.js|CH03-TP02-solution.js]]

## Pourquoi cette solution fonctionne

Le résultat ne dépend pas d’une conversion cachée. Pour comparer un âge obtenu depuis un champ HTML, le convertir explicitement au préalable.

## Vérification

Lance `node CH03-TP02-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- `"18" == 18` est true, `"18" === 18` est false.
- Les bornes 18 et 17 ont des résultats différents.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
