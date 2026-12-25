# Corrigé 02 — Synchroniser deux champs frères

**Chapitre 09 · Correspond au :** [[02 - Interactivite et etat/09 - Communication entre composants/TP/TP 02 - Synchroniser deux champs frères|TP 02]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
function Champ({ etiquette, valeur, onChanger }) {
  return <label>{etiquette} <input value={valeur} onChange={e => onChanger(e.target.value)} /></label>;
}
export default function App() {
  const [texte, setTexte] = useState('');
  return <main><h1>Champs synchronisés</h1>
    <Champ etiquette="Premier" valeur={texte} onChanger={setTexte} />
    <Champ etiquette="Second" valeur={texte} onChanger={setTexte} />
  </main>;
}
```

## Pourquoi cette solution fonctionne

Une seule variable d’état existe dans `App`. Chaque enfant est un champ contrôlé par le parent.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Modifier l’un des deux champs actualise immédiatement l’autre.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
