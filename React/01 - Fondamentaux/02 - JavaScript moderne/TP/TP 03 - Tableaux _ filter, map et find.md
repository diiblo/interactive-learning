# TP 03 — Tableaux : filter, map et find

**Chapitre :** 02 · **Niveau :** Application

## Contexte

Tu affiches uniquement les compétences de niveau au moins 3, en majuscules.

## Ta mission

À partir du tableau fourni, crée `selection` avec `filter`, puis `etiquettes` avec `map`, puis trouve CSS avec `find`. Ne modifie pas le tableau original. Affiche la liste des étiquettes et le niveau de CSS.

## Point de départ

```js
const competences = [
  { id: 1, nom: 'HTML', niveau: 3 },
  { id: 2, nom: 'CSS', niveau: 2 },
  { id: 3, nom: 'JavaScript', niveau: 4 },
];
```

## Critères de réussite

Affichage des étiquettes `HTML`, `JAVASCRIPT`, puis `2`. Trois éléments restent dans le tableau d’origine.

<details>
<summary>Indice (à consulter seulement si bloqué)</summary>

`filter` renvoie un tableau, `find` un seul objet ou `undefined`.

</details>

## Avant de consulter le corrigé

- [ ] J’ai produit ma propre réponse ou mon propre programme.
- [ ] J’ai comparé le résultat aux critères de réussite.
- [ ] Je sais expliquer la méthode.

**Corrigé :** [[01 - Fondamentaux/02 - JavaScript moderne/Corriges/Corrige 03 - Tableaux : filter, map et find|ouvrir après avoir essayé]] · **Retour :** [[01 - Fondamentaux/02 - JavaScript moderne/00 - Parcours|parcours du chapitre]]
