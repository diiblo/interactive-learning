# Corrigé TP 02 — Relier un fichier JavaScript à HTML

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/01 - Comprendre JavaScript/TP/TP 02 - Relier un fichier JavaScript à HTML|TP 02]].

## Solution complète

```js
console.log("Navigateur prêt");
console.log("Message visible dans la console, pas dans le HTML.");
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP02-solution.js|CH01-TP02-solution.js]]

## Pourquoi cette solution fonctionne

Le fichier HTML fournit le document, tandis que le fichier `.js` écrit dans la console ; le navigateur lit le chemin indiqué dans `src`.

## Vérification

Lance `node CH01-TP02-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- La page affiche le titre.
- La console du navigateur affiche « Navigateur prêt ».
- Tu peux expliquer la différence entre les deux affichages.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
