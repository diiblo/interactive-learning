# Corrigé TP 03 — Comparer navigateur et Node

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/01 - Comprendre JavaScript/TP/TP 03 - Comparer navigateur et Node|TP 03]].

## Solution complète

```js
console.log("window :", typeof window);
console.log("document :", typeof document);
console.log("process :", typeof process);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/01 - Comprendre JavaScript/Code/CH01-TP03-solution.js|CH01-TP03-solution.js]]

## Pourquoi cette solution fonctionne

Les API ne sont pas fournies uniquement par JavaScript : Node et le navigateur proposent des objets propres à leur environnement.

## Vérification

Lance `node CH01-TP03-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- Node affiche `undefined` pour `window` et `document`.
- Le navigateur expose `window` et `document`.
- Aucune erreur de référence ne doit interrompre le fichier.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
