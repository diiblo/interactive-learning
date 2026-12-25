# Corrigé 05 — Afficher un statut et un état vide

**Chapitre 05 · Correspond au [[01 - Fondamentaux/05 - Props listes et conditions/TP/TP 05 - Afficher un statut et un état vide|TP 05]]**

## Solution de référence

```jsx
function ProjectList({ projets }) {
  if (projets.length === 0) return <p>Aucun projet pour le moment.</p>;
  return <ul>{projets.map((projet) => (
    <li key={projet.id}>
      <strong>{projet.titre}</strong> — {projet.publie ? 'Publié' : 'Brouillon'}
      {projet.urgent && <span> · Prioritaire</span>}
    </li>
  ))}</ul>;
}
const projets = [
  { id: 'p1', titre: 'Portfolio', publie: true, urgent: false },
  { id: 'p2', titre: 'API', publie: false, urgent: true },
];
export default function App() {
  return <main><h1>Liste remplie</h1><ProjectList projets={projets} />
    <h2>Liste vide</h2><ProjectList projets={[]} />
  </main>;
}
```

## Pourquoi cela fonctionne

Le retour anticipé traite le cas vide. Le ternaire choisit exactement un des deux statuts. `urgent` est booléen, donc la condition `&&` ne produit pas de zéro visible.

## Comment vérifier

- [ ] Le message vide est visible sans erreur.
- [ ] Chaque statut est correct et le badge urgent conditionnel.
- [ ] Pas de `0` parasite dans le DOM.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
