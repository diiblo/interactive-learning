# Corrigé 03 — Mettre en page une galerie responsive

**Chapitre 06 · Correspond au [[01 - Fondamentaux/06 - Styles et composition/TP/TP 03 - Mettre en page une galerie responsive|TP 03]]**

## Solution de référence

```jsx
/* src/App.css */
.gallery { display: grid; gap: 1rem; grid-template-columns: 1fr; }
@media (min-width: 48rem) {
  .gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 68.75rem) {
  .gallery { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

/* src/App.jsx */
import './App.css';
import ProjectCard from './components/ProjectCard.jsx';
const projets = [{ id: 'a', titre: 'Portfolio' }, { id: 'b', titre: 'Notes' }, { id: 'c', titre: 'Catalogue' }];
export default function App() {
  return <main className="gallery">{projets.map((p) => (
    <ProjectCard key={p.id} titre={p.titre} description="Exercice React" />
  ))}</main>;
}
```

## Pourquoi cela fonctionne

La grille passe d’une à deux puis trois colonnes selon l’espace disponible. Le `minmax(0, 1fr)` autorise les cartes à rétrécir et limite les débordements.

## Comment vérifier

- [ ] À 375 px les cartes ne débordent pas horizontalement.
- [ ] À 800 px deux colonnes sont possibles.
- [ ] À 1280 px trois colonnes sont possibles.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
