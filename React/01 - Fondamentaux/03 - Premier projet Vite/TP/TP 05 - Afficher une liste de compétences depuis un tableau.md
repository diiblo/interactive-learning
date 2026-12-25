# TP 05 — Afficher une liste de compétences depuis un tableau

**Chapitre :** 03 · **Niveau :** Approfondissement

## Contexte

Tu remplaces trois étiquettes écrites à la main par une seule source de données.

## Ta mission

Déclare un tableau de trois objets `{ id, nom }`, puis affiche une liste `<ul>` dont les éléments sont produits par `map`. Chaque `<li>` doit avoir une `key` stable. Le titre de la section sera « Mes compétences ».

## Point de départ

```js
const competences = [
  { id: 1, nom: 'HTML' },
  { id: 2, nom: 'CSS' },
  { id: 3, nom: 'JavaScript' },
];
```

## Critères de réussite

Trois éléments visibles et aucune alerte « unique key » dans la console.

<details>
<summary>Indice (à consulter seulement si bloqué)</summary>

Le résultat de `map` peut être un élément JSX.

</details>

## Avant de consulter le corrigé

- [ ] J’ai produit ma propre réponse ou mon propre programme.
- [ ] J’ai comparé le résultat aux critères de réussite.
- [ ] Je sais expliquer la méthode.

**Corrigé :** [[01 - Fondamentaux/03 - Premier projet Vite/Corriges/Corrige 05 - Afficher une liste de compétences depuis un tableau|ouvrir après avoir essayé]] · **Retour :** [[01 - Fondamentaux/03 - Premier projet Vite/00 - Parcours|parcours du chapitre]]
