# Corrigé TP 04 — Appliquer un tarif selon l’âge

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/03 - Operateurs et conditions/TP/TP 04 - Appliquer un tarif selon l’âge|TP 04]].

## Solution complète

```js
const ageTexte = "17";
const age = Number(ageTexte);
if (!Number.isFinite(age) || age < 0 || age > 120) {
  console.log("Âge invalide");
} else if (age < 12) {
  console.log("Enfant");
} else if (age < 18) {
  console.log("Adolescent");
} else {
  console.log("Adulte");
}
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP04-solution.js|CH03-TP04-solution.js]]

## Pourquoi cette solution fonctionne

L’ordre des conditions évite les chevauchements. La borne 12 passe à Adolescent et la borne 18 passe à Adulte.

## Vérification

Lance `node CH03-TP04-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- 17 donne Adolescent ; 12 donne Adolescent ; 18 donne Adulte.
- Une saisie non numérique ou hors bornes est refusée.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
