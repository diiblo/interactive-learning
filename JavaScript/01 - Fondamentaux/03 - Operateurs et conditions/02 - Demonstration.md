# Démonstration — Un tarif de cinéma

Crée `cinema.js` :

```js
const ageSaisi = "17";
const age = Number(ageSaisi);
const estEtudiant = true;

if (!Number.isFinite(age) || age < 0) {
  console.log("Âge invalide");
} else if (age < 12) {
  console.log("Tarif enfant : 5 €");
} else if (age < 18 || estEtudiant) {
  console.log("Tarif réduit : 7 €");
} else {
  console.log("Tarif normal : 11 €");
}
```

Exécute le script, puis teste successivement `11`, `12`, `17`, `18`, `-1`, `"abc"`. Pour `18`, change aussi `estEtudiant` à `false`. Note les résultats et explique **pourquoi** la branche choisie est exécutée.

**Attention :** le test `Number.isFinite(age)` vérifie la conversion ; `age < 0` vérifie la règle métier. Les deux sont nécessaires.
