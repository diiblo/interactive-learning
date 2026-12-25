# Corrigé TP 03 — Évaluer une autorisation à plusieurs critères

> **Lis ce corrigé après avoir tenté l'exercice.** Reprends le fichier de départ et écris toi-même la solution, puis compare.

Retour au [[01 - Fondamentaux/03 - Operateurs et conditions/TP/TP 03 - Évaluer une autorisation à plusieurs critères|TP 03]].

## Solution complète

```js
const age = 20;
const possedeBillet = true;
const estSuspendu = false;
const estEtudiant = false;
const peutEntrer = (age >= 18) && possedeBillet && !estSuspendu;
const aReduction = (age < 26) || estEtudiant;
console.log("Entrée autorisée :", peutEntrer);
console.log("Tarif réduit :", aReduction);
```

**Fichier prêt à lancer :** [[01 - Fondamentaux/03 - Operateurs et conditions/Code/CH03-TP03-solution.js|CH03-TP03-solution.js]]

## Pourquoi cette solution fonctionne

Les règles deviennent faciles à lire lorsqu’on nomme les conditions intermédiaires. Une suspension ne peut pas être contournée par un billet.

## Vérification

Lance `node CH03-TP03-solution.js` depuis le dossier `Code` du chapitre et vérifie les résultats suivants :

- L’entrée initiale est autorisée.
- Une suspension interdit toujours l’entrée.
- La réduction peut être accordée par au moins un des deux critères.

## À maîtriser

Explique ce qui se passerait si tu modifiais une valeur de départ. Si tu n'y arrives pas, relis le cours puis refais le TP sans le corrigé.
