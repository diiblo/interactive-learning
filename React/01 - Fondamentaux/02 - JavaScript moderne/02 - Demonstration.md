# Démonstration — Préparer les données de ReactLab

Crée `demo.mjs` :

```js
const developpeur = {
  prenom: 'Alex',
  competences: [
    { id: 1, nom: 'HTML', niveau: 3 },
    { id: 2, nom: 'CSS', niveau: 2 },
    { id: 3, nom: 'JavaScript', niveau: 4 },
  ],
};

const competencesSolides = developpeur.competences
  .filter((competence) => competence.niveau >= 3)
  .map(({ nom }) => nom);

const presentation = `${developpeur.prenom} maîtrise : ${competencesSolides.join(', ')}`;
console.log(presentation);
```

Lance `node demo.mjs`.

**Résultat attendu :** `Alex maîtrise : HTML, JavaScript`.

1. `filter` conserve les niveaux 3 et 4.
2. `map` extrait le nom de chaque compétence.
3. `join(', ')` produit un texte lisible.
4. `const` protège le nom de variable d'une réaffectation, mais les propriétés de l'objet ne sont pas automatiquement figées.

**Variation :** change le niveau de CSS à `3` ; le résultat doit mentionner CSS. Essaie ensuite `>= 4` et explique pourquoi seule JavaScript reste.
