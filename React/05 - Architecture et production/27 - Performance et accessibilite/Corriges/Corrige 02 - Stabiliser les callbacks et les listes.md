# Corrigé 02 — Stabiliser les callbacks et les listes

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

La stabilité du callback n’a d’intérêt que si le composant enfant peut réellement exploiter des props inchangées.

## Solution de référence

```tsx
const toggle = useCallback((id:string)=>{
  setTasks(current=>current.map(task=>task.id===id
    ? {...task, done:!task.done}
    : task));
},[]);
// TaskItem.tsx
const TaskItem = memo(function TaskItem({task,onToggle}:Props){
  return <label><input type="checkbox" checked={task.done}
    onChange={()=>onToggle(task.id)} />{task.title}</label>;
});
```

## Contrôle de la solution

La correction de référence conserve en plus le nom accessible `aria-label="Terminer …"` et le balisage de liste ; ne les retire pas pour optimiser.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/27 - Performance et accessibilite/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/27 - Performance et accessibilite/TP/TP 02 - Stabiliser les callbacks et les listes|Relire l'énoncé]].
