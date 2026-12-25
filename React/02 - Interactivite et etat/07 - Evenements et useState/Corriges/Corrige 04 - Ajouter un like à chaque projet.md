# Corrigé 04 — Ajouter un like à chaque projet

**Chapitre 07 · Correspond au :** [[02 - Interactivite et etat/07 - Evenements et useState/TP/TP 04 - Ajouter un like à chaque projet|TP 04]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
const initiaux = [{ id: 'a', titre: 'Portfolio', likes: 0 }, { id: 'b', titre: 'Catalogue', likes: 1 }];
export default function App() {
  const [projets, setProjets] = useState(initiaux);
  function aimer(id) { setProjets(liste => liste.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p)); }
  return <main><h1>Projets</h1><ul>{projets.map(p =>
    <li key={p.id}>{p.titre} · {p.likes} like(s) <button type="button" onClick={() => aimer(p.id)}>J’aime</button></li>
  )}</ul></main>;
}
```

## Pourquoi cette solution fonctionne

Ne pas écrire `p.likes++` : on crée un nouvel objet pour la ligne modifiée.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Seul le compteur de la ligne ciblée augmente ; les ID restent stables.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
