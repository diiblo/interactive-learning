# Corrigé 05 — Supprimer et restaurer des éléments

**Chapitre 07 · Correspond au :** [[02 - Interactivite et etat/07 - Evenements et useState/TP/TP 05 - Supprimer et restaurer des éléments|TP 05]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
const initiales = [{ id: 'html', nom: 'HTML' }, { id: 'css', nom: 'CSS' }, { id: 'react', nom: 'React' }];
export default function App() {
  const [items, setItems] = useState(initiales);
  return <main><h1>Compétences</h1><button type="button" onClick={() => setItems(initiales)}>Restaurer</button>
    {items.length === 0 && <p>Aucune compétence.</p>}
    <ul>{items.map(item => <li key={item.id}>{item.nom} <button type="button" onClick={() => setItems(l => l.filter(x => x.id !== item.id))}>Retirer</button></li>)}</ul>
  </main>;
}
```

## Pourquoi cette solution fonctionne

Le tableau initial n’est jamais muté : `filter` produit une nouvelle liste.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Après suppression, seul le bon élément disparaît ; la restauration redonne trois lignes.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
