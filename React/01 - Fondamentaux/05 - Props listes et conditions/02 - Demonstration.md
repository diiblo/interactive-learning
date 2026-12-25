# Démonstration — Générer des cartes depuis des données

Nous allons remplacer un affichage répété manuellement par un composant et un tableau d'objets.

```jsx
const projets = [
  { id: 'portfolio', titre: 'Portfolio', publie: true },
  { id: 'notes', titre: 'Notes', publie: false },
];

function ProjectCard({ titre, publie }) {
  return <article><h3>{titre}</h3><p>{publie ? 'Publié' : 'Brouillon'}</p></article>;
}

export default function App() {
  const visibles = projets.filter((projet) => projet.publie);
  return (
    <main>
      <h1>Mes projets</h1>
      <div>
        {visibles.map((projet) => (
          <ProjectCard key={projet.id} titre={projet.titre} publie={projet.publie} />
        ))}
      </div>
    </main>
  );
}
```

**Essais :** ajoute un projet publié puis un brouillon ; change la valeur de `publie`. Observe quelles cartes apparaissent. Enfin, passe un tableau vide : ajoute un message « Aucun projet publié » plutôt qu'un conteneur vide.

**Diagnostic :** la clé est sur `<ProjectCard />`, non sur son `<article>` interne ; le filtrage n'a pas modifié `projets`.
