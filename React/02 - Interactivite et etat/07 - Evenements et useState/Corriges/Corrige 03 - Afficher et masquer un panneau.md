# Corrigé 03 — Afficher et masquer un panneau

**Chapitre 07 · Correspond au :** [[02 - Interactivite et etat/07 - Evenements et useState/TP/TP 03 - Afficher et masquer un panneau|TP 03]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [ouvert, setOuvert] = useState(false);
  return <main><h1>À propos</h1>
    <button type="button" aria-expanded={ouvert} aria-controls="details" onClick={() => setOuvert(v => !v)}>
      {ouvert ? 'Masquer' : 'Afficher'} la description
    </button>
    <div id="details" hidden={!ouvert}><p>Je développe des projets en React.</p></div>
  </main>;
}
```

## Pourquoi cette solution fonctionne

`hidden` retire le contenu de l’affichage mais maintient la cible `aria-controls` dans le DOM.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Le libellé bascule et la description est masquée sans supprimer son conteneur du DOM.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
