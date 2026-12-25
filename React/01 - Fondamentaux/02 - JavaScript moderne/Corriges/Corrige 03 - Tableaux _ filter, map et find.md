# Corrigé du TP 03 — Tableaux : filter, map et find

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/02 - JavaScript moderne/TP/TP 03 - Tableaux : filter, map et find|retour à l’énoncé]].

## Solution de référence

```js
const competences = [
  { id: 1, nom: 'HTML', niveau: 3 },
  { id: 2, nom: 'CSS', niveau: 2 },
  { id: 3, nom: 'JavaScript', niveau: 4 },
];
const selection = competences.filter((c) => c.niveau >= 3);
const etiquettes = selection.map((c) => c.nom.toUpperCase());
const css = competences.find((c) => c.nom === 'CSS');
console.log(etiquettes);
console.log(css?.niveau);
console.log(competences.length);
```

Affiche `['HTML', 'JAVASCRIPT']`, puis `2`, puis `3`.

## Pourquoi cette solution ?

L’opérateur `?.` évite une erreur si aucune compétence CSS ne correspond. Ce n’est pas obligatoire ici, mais rend la lecture plus sûre.

## Test et variante

Remplace CSS par Rust dans `find` : le niveau ne doit pas faire planter le script.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
