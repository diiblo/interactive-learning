# Corrigé TP 01 — Premier message dans Node

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/01 - Comprendre JavaScript/TP/TP 01 - Premier message dans Node|TP 01]].

## Solution complète

```js
console.log("Démarrage JS");
console.log("Objectif : apprendre le langage");
console.log("Fin du programme");
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP01-solution.js|CH01-TP01-solution.js]]

## Pourquoi cette solution fonctionne

Le terminal exécute le programme Node ; il ne montre pas une page web. Chaque `console.log` ajoute une ligne.

## Vérification

Lance `node CH01-TP01-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- Trois lignes dans le terminal, dans le bon ordre.
- Aucune saisie ni dépendance npm nécessaire.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
