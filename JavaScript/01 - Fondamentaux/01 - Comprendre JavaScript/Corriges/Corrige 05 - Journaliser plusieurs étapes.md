# Corrigé TP 05 — Journaliser plusieurs étapes

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/01 - Comprendre JavaScript/TP/TP 05 - Journaliser plusieurs étapes|TP 05]].

## Solution complète

```js
console.log("=== Déroulement ===");
console.log("1. Lecture");
console.log("2. Traitement");
console.log("3. Résultat");
console.log("Terminé\nPrêt pour la suite");
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP05-solution.js|CH01-TP05-solution.js]]

## Pourquoi cette solution fonctionne

Les messages de diagnostic servent à raconter l’exécution ; le caractère `\n` représente un saut de ligne dans la chaîne.

## Vérification

Lance `node CH01-TP05-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- Les étapes sont numérotées et dans l’ordre.
- Le dernier message occupe deux lignes sans deux appels séparés.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
