# Corrigé TP 06 — Réaliser le noyau de TaskFlow

**Chapitre 11** · [[02 - Interactivite et etat/11 - Hooks Context et Reducer/TP/TP 06 - Réaliser le noyau de TaskFlow|Retour à l’énoncé]]

## Une solution possible

```jsx
// Noyau de reducer — la solution complète est dans les sources TaskFlow.
export function tachesReducer(etat, action) {
  switch (action.type) {
    case 'ajouter': return [{ id: action.id, titre: action.titre, terminee: false }, ...etat];
    case 'modifier': return etat.map(t => t.id === action.id ? { ...t, titre: action.titre } : t);
    case 'basculer': return etat.map(t => t.id === action.id ? { ...t, terminee: !t.terminee } : t);
    case 'supprimer': return etat.filter(t => t.id !== action.id);
    default: throw new Error(`Action inconnue : ${action.type}`);
  }
}
// Dans le Provider : useReducer(tachesReducer, [], lireTaches),
// puis useEffect(() => localStorage.setItem(CLE, JSON.stringify(taches)), [taches]).
```

## Pourquoi cela fonctionne

Le reducer demeure pur ; un effet écrit la liste. Le projet TaskFlow fournit la variante complète avec validations, formulaires et pages.

## Vérification concrète

Ajouter, modifier, terminer, supprimer, actualiser : état cohérent. Examiner le code source livré dans `Projets/01 - TaskFlow`.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
