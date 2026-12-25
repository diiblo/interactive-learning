# Corrigé 02 — Isoler le CSS d’une carte avec un module

**Chapitre 06 · Correspond au [[01 - Fondamentaux/06 - Styles et composition/TP/TP 02 - Isoler le CSS d’une carte avec un module|TP 02]]**

## Solution de référence

```jsx
/* src/components/ProjectCard.module.css */
.card { border: 1px solid #c7d2e2; border-radius: .85rem; padding: 1rem; background: white; }
.title { margin-top: 0; color: #1e3a8a; }

/* src/components/ProjectCard.jsx */
import styles from './ProjectCard.module.css';
export default function ProjectCard({ titre, description }) {
  return <article className={styles.card}>
    <h3 className={styles.title}>{titre}</h3><p>{description}</p>
  </article>;
}

/* src/App.jsx */
import ProjectCard from './components/ProjectCard.jsx';
export default function App() {
  return <main><ProjectCard titre="Portfolio" description="Site React" /></main>;
}
```

## Pourquoi cela fonctionne

Les identifiants des classes du module sont rendus uniques par l’outillage. Cela réduit les conflits. Les styles hérités et variables globales restent possibles.

## Comment vérifier

- [ ] Le nom du fichier se termine par `.module.css`.
- [ ] Les classes sont utilisées via l’objet `styles`.
- [ ] La carte affiche titre et description et reçoit ses styles propres.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
