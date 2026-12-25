# Corrigé TP 03 — Composer une fiche avec un template literal

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/02 - Variables et types/TP/TP 03 - Composer une fiche avec un template literal|TP 03]].

## Solution complète

```js
const prenom = "Maya";
const ville = "Lille";
const metier = "développeuse";
console.log("=== Profil ===");
console.log(`${prenom} vit à ${ville} et travaille comme ${metier}.`);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/02 - Variables et types/Code/CH02-TP03-solution.js|CH02-TP03-solution.js]]

## Pourquoi cette solution fonctionne

Les template literals séparent clairement les données de la phrase ; le même code fonctionne avec d’autres profils.

## Vérification

Lance `node CH02-TP03-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- La phrase contient les trois valeurs.
- Pas de longue concaténation avec plusieurs `+`.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
