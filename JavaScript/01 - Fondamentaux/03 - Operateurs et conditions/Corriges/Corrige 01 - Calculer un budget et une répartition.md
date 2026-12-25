# Corrigé TP 01 — Calculer un budget et une répartition

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/03 - Operateurs et conditions/TP/TP 01 - Calculer un budget et une répartition|TP 01]].

## Solution complète

```js
const budget = 100;
const depense = 18;
const quantite = 3;
const total = depense * quantite;
const reste = budget - total;
console.log("Total :", total);
console.log("Budget restant :", reste);
console.log("Reste de division :", budget % quantite);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP01-solution.js|CH03-TP01-solution.js]]

## Pourquoi cette solution fonctionne

Les parenthèses rendent l’intention claire. Le modulo `%` fournit le reste d’une division entière dans ce cas.

## Vérification

Lance `node CH03-TP01-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- La dépense totale vaut 54.
- Le budget restant vaut 46.
- Le reste de 100 divisé par 3 vaut 1.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
