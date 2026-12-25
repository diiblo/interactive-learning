# Corrigé 03 — Afficher une liste avec des clés stables

**Chapitre 05 · Correspond au [[01 - Fondamentaux/05 - Props listes et conditions/TP/TP 03 - Afficher une liste avec des clés stables|TP 03]]**

## Solution de référence

```jsx
const projets = [
  { id: 'p0', titre: 'Carnet', categorie: 'Productivité' },
  { id: 'p1', titre: 'Portfolio', categorie: 'Web' },
  { id: 'p2', titre: 'Notes', categorie: 'Outils' },
  { id: 'p3', titre: 'Catalogue', categorie: 'Web' },
];
export default function App() {
  return <main><h1>Projets</h1><ul>{projets.map((projet) => (
    <li key={projet.id}>{projet.titre} — {projet.categorie}</li>
  ))}</ul></main>;
}
```

## Pourquoi cela fonctionne

La propriété id représente l’identité du projet et survit à un changement d’ordre. L’indice dépend de la position et peut provoquer une mauvaise réutilisation des éléments lors de modifications ultérieures.

## Comment vérifier

- [ ] Une seule expression map génère toutes les lignes.
- [ ] Les keys sont basées sur id et non sur index.
- [ ] L’ajout d’un projet ne requiert aucune nouvelle ligne JSX.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
