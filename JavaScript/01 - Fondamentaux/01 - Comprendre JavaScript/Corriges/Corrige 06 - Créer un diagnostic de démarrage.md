# Corrigé TP 06 — Créer un diagnostic de démarrage

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/01 - Comprendre JavaScript/TP/TP 06 - Créer un diagnostic de démarrage|TP 06]].

## Solution complète

```js
console.log("=== Diagnostic JavaScript ===");
console.log("Formation : lot 01");
console.log("Objet window :", typeof window);
console.log("Diagnostic terminé");
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP06-solution.js|CH01-TP06-solution.js]]

## Pourquoi cette solution fonctionne

Ce script sépare l’affichage commun du diagnostic d’environnement. C’est un premier pas vers un programme vérifiable sur deux plateformes.

## Vérification

Lance `node CH01-TP06-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- L’en-tête et le nom du cours ne changent pas.
- Le type de `window` change selon l’environnement.
- Le script fonctionne dans les deux cas.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
