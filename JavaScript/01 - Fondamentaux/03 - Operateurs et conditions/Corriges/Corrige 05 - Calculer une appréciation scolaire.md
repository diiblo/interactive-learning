# Corrigé TP 05 — Calculer une appréciation scolaire

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/03 - Operateurs et conditions/TP/TP 05 - Calculer une appréciation scolaire|TP 05]].

## Solution complète

```js
const noteTexte = "14.5";
const note = Number(noteTexte);
if (!Number.isFinite(note) || note < 0 || note > 20) {
  console.log("Note invalide");
} else if (note < 10) {
  console.log("Insuffisant");
} else if (note < 12) {
  console.log("Passable");
} else if (note < 16) {
  console.log("Bien");
} else {
  console.log("Très bien");
}
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP05-solution.js|CH03-TP05-solution.js]]

## Pourquoi cette solution fonctionne

Chaque intervalle commence là où le précédent se termine. Tester 10, 12 et 16 détecte des erreurs `>` au lieu de `>=`.

## Vérification

Lance `node CH03-TP05-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- 14.5 donne Bien.
- 10 donne Passable, 16 donne Très bien.
- Une note hors [0,20] donne Note invalide.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
