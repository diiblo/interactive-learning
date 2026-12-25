# Démonstration guidée — Un petit reducer de tâches

1. Définir trois actions : `ajouter`, `terminer`, `supprimer`.
2. Le reducer retourne toujours une **nouvelle liste**.
3. Utiliser `useReducer` dans `App` à la place de plusieurs setters.
4. Afficher le nombre de tâches restantes par un simple `filter`.
5. Déplacer la logique d'écriture dans `localStorage` hors du reducer, dans un `useEffect`.
6. Extraire un Hook `useTaches` et un Context quand deux pages distinctes doivent accéder à la liste.

```jsx
import { useReducer } from 'react';

function reducer(etat, action) {
  switch (action.type) {
    case 'ajouter': return [...etat, action.tache];
    case 'terminer': return etat.map(t =>
      t.id === action.id ? { ...t, terminee: !t.terminee } : t);
    case 'supprimer': return etat.filter(t => t.id !== action.id);
    default: throw new Error('Action inconnue : ' + action.type);
  }
}

export default function DemoReducer() {
  const [taches, dispatch] = useReducer(reducer, []);
  const ajouter = () => dispatch({
    type: 'ajouter', tache: { id: crypto.randomUUID(), titre: 'Nouvelle tâche', terminee: false }
  });
  return <section>
    <button type="button" onClick={ajouter}>Ajouter</button>
    <p>{taches.filter(t => !t.terminee).length} tâche(s) restantes</p>
    <ul>{taches.map(t => <li key={t.id}>{t.titre}
      <button type="button" onClick={() => dispatch({ type: 'terminer', id: t.id })}>
        Basculer
      </button>
    </li>)}</ul>
  </section>;
}
```

**Questions :** pourquoi `reducer` ne doit-il pas appeler `localStorage` ? Pourquoi une nouvelle liste est-elle indispensable ? Qu'apporte une action explicite à la lisibilité ?
