# Corrigé 04 — Faire remonter une suppression depuis une carte

**Chapitre 09 · Correspond au :** [[02 - Interactivite et etat/09 - Communication entre composants/TP/TP 04 - Faire remonter une suppression depuis une carte|TP 04]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
const initiaux = [{ id: 'a', titre: 'Portfolio' }, { id: 'b', titre: 'Catalogue' }];
function Carte({ projet, onSupprimer }) { return <li>{projet.titre} <button type="button" onClick={() => onSupprimer(projet.id)}>Supprimer</button></li>; }
export default function App() {
  const [projets, setProjets] = useState(initiaux);
  function supprimer(id) { setProjets(l => l.filter(p => p.id !== id)); }
  return <main><h1>Projets : {projets.length}</h1><ul>{projets.map(p => <Carte key={p.id} projet={p} onSupprimer={supprimer} />)}</ul></main>;
}
```

## Pourquoi cette solution fonctionne

Passer `onSupprimer={supprimer}`, puis `() => onSupprimer(projet.id)` dans l’enfant évite une exécution prématurée.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Une seule carte disparaît par clic ; le parent reste responsable du tableau.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
