# Corrigé TP 04 — Réparer un script en erreur

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/01 - Comprendre JavaScript/TP/TP 04 - Réparer un script en erreur|TP 04]].

## Solution complète

```js
console.log("Avant");
console.log("Bonjour");
console.log("Après");
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP04-solution.js|CH01-TP04-solution.js]]

## Pourquoi cette solution fonctionne

`Bonjour` n’était pas déclaré. En le plaçant entre guillemets, on demande à JavaScript d’afficher du texte plutôt que de chercher une variable.

## Vérification

Lance `node CH01-TP04-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- Tu identifies `ReferenceError` dans la version erronée.
- La version corrigée affiche Avant, Bonjour, Après.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
