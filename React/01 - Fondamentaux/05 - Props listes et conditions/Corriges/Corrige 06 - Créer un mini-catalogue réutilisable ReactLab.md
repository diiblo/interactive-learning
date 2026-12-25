# Corrigé 06 — Créer un mini-catalogue réutilisable ReactLab

**Chapitre 05 · Correspond au [[01 - Fondamentaux/05 - Props listes et conditions/TP/TP 06 - Créer un mini-catalogue réutilisable ReactLab|TP 06]]**

## Solution de référence

```jsx
// src/data/portfolio.js
export const projets = [
  { id: 'p1', titre: 'Portfolio', description: 'Site de présentation', publie: true, niveau: 'debutant' },
  { id: 'p2', titre: 'Carnet', description: 'Notes personnelles', publie: false, niveau: 'avance' },
  { id: 'p3', titre: 'Catalogue', description: 'Liste de produits', publie: true, niveau: 'avance' },
];

// src/components/ProjectCard.jsx
export default function ProjectCard({ titre, description, niveau }) {
  return <article><h3>{titre}</h3><p>{description}</p>
    <span>{niveau === 'avance' ? 'Avancé' : 'Débutant'}</span>
  </article>;
}

// src/components/ProjectGallery.jsx
import ProjectCard from './ProjectCard.jsx';
export default function ProjectGallery({ projets }) {
  const publics = projets.filter((projet) => projet.publie);
  if (publics.length === 0) return <p>Aucun projet publié.</p>;
  return <div>{publics.map((projet) => (
    <ProjectCard key={projet.id} titre={projet.titre} description={projet.description} niveau={projet.niveau} />
  ))}</div>;
}

// Dans App.jsx
// import { projets } from './data/portfolio.js';
// import ProjectGallery from './components/ProjectGallery.jsx';
// <ProjectGallery projets={projets} />
```

## Pourquoi cela fonctionne

Le parent possède et filtre les données, les cartes présentent une seule entrée. Les importations sont illustrées pour App : la dernière ligne n’est pas un composant autonome, il faut l’intégrer dans le JSX de l’App existante.

## Comment vérifier

- [ ] Aucun contenu métier n’est recopié dans les cartes.
- [ ] Deux projets publiés sont visibles, le brouillon ne l’est pas.
- [ ] L’état vide est testé et le build passe.
- [ ] Pas d’état interactif ni de mutation.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
