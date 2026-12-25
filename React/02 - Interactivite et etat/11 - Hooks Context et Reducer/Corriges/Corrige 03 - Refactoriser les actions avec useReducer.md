# Corrigé TP 03 — Refactoriser les actions avec useReducer

**Chapitre 11** · [[02 - Interactivite et etat/11 - Hooks Context et Reducer/TP/TP 03 - Refactoriser les actions avec useReducer|Retour à l’énoncé]]

## Une solution possible

```jsx
import { useReducer } from 'react';
function reducer(etat, action) {
  switch (action.type) {
    case 'ajouter': return [...etat, action.tache];
    case 'basculer': return etat.map(t => t.id === action.id ? { ...t, terminee: !t.terminee } : t);
    case 'supprimer': return etat.filter(t => t.id !== action.id);
    default: throw new Error(`Action inconnue : ${action.type}`);
  }
}
export default function Liste() {
  const [taches, dispatch] = useReducer(reducer, []);
  function ajouter() { dispatch({ type: 'ajouter', tache: { id: crypto.randomUUID(), titre: 'À réviser', terminee: false } }); }
  return <div>
    <button type="button" onClick={ajouter}>Ajouter</button>
    <ul>{taches.map(t => <li key={t.id}>
      <label><input type="checkbox" checked={t.terminee} onChange={() => dispatch({ type: 'basculer', id: t.id })} />{t.titre}</label>
      <button type="button" onClick={() => dispatch({ type: 'supprimer', id: t.id })}>Supprimer</button>
    </li>)}</ul>
  </div>;
}
```

## Pourquoi cela fonctionne

Le reducer travaille uniquement sur les paramètres reçus et retourne un nouvel état. `crypto.randomUUID()` est créé au moment de l’événement, hors reducer.

## Vérification concrète

Ajouter deux tâches, basculer la première et supprimer la seconde : l’état final conserve une seule tâche terminée.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
