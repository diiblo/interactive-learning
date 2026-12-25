# Corrigé 01 — Transmettre une action à un enfant

**Chapitre 09 · Correspond au :** [[02 - Interactivite et etat/09 - Communication entre composants/TP/TP 01 - Transmettre une action à un enfant|TP 01]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
function BoutonAction({ texte, onActiver }) { return <button type="button" onClick={onActiver}>{texte}</button>; }
export default function App() {
  const [compteur, setCompteur] = useState(0);
  return <main><p>Clics : {compteur}</p><BoutonAction texte="Ajouter" onActiver={() => setCompteur(v => v + 1)} /></main>;
}
```

## Pourquoi cette solution fonctionne

Un callback est une fonction transmise dans une prop. L’enfant n’accède pas directement au setter du parent.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Le parent détient le compteur et le bouton enfant déclenche son callback.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
