# Corrigé 04 — Filtrer les projets sans changer les données

**Chapitre 05 · Correspond au [[01 - Fondamentaux/05 - Props listes et conditions/TP/TP 04 - Filtrer les projets sans changer les données|TP 04]]**

## Solution de référence

```jsx
const projets = [
  { id: 'p1', titre: 'Portfolio', publie: true },
  { id: 'p2', titre: 'Notes', publie: false },
  { id: 'p3', titre: 'Catalogue', publie: true },
];
function ListeProjets({ projets, seulementPublies = false }) {
  const visibles = seulementPublies ? projets.filter((projet) => projet.publie) : projets;
  return <ul>{visibles.map((projet) => <li key={projet.id}>{projet.titre}</li>)}</ul>;
}
export default function App() {
  return <main><h1>Tous</h1><ListeProjets projets={projets} />
    <h2>Publiés</h2><ListeProjets projets={projets} seulementPublies />
  </main>;
}
```

## Pourquoi cela fonctionne

`filter` renvoie un nouveau tableau. L’option booléenne (écriture abrégée `seulementPublies`) permet de réutiliser le même composant sans modifier sa source de données.

## Comment vérifier

- [ ] Les deux listes n’affichent pas le même nombre d’éléments.
- [ ] Le tableau d’origine conserve ses trois entrées.
- [ ] Les keys sont stables.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
