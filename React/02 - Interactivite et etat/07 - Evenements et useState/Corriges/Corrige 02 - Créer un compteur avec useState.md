# Corrigé 02 — Créer un compteur avec useState

**Chapitre 07 · Correspond au :** [[02 - Interactivite et etat/07 - Evenements et useState/TP/TP 02 - Créer un compteur avec useState|TP 02]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
export default function App() {
  const [compteur, setCompteur] = useState(0);
  return <main><h1>Compteur : {compteur}</h1>
    <button type="button" onClick={() => setCompteur(c => c + 1)}>+1</button>
    <button type="button" onClick={() => setCompteur(0)}>Réinitialiser</button>
  </main>;
}
```

## Pourquoi cette solution fonctionne

La forme `c => c + 1` utilise la valeur d’état réellement courante.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Chaque clic incrémente une fois ; Réinitialiser ramène à zéro.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
