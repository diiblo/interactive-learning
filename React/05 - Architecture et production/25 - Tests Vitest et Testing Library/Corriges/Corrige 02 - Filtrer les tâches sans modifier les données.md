# Corrigé 02 — Filtrer les tâches sans modifier les données

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Un test de non-mutation protège React : une fonction qui trie ou modifie les objets en place peut provoquer des anomalies de rendu.

## Solution de référence

```ts
import { expect, it } from 'vitest';
import { filterTasks, type Task } from './tasks';
it('filtre sans modifier la source', () => {
  const tasks:Task[] = [
    {id:'1',title:'Tester React',done:false},
    {id:'2',title:'Tester clavier',done:true},
    {id:'3',title:'Publier',done:false},
  ];
  expect(filterTasks(tasks, '  TESTER  ')).toHaveLength(2);
  expect(tasks.map(t=>t.title)).toEqual(['Tester React','Tester clavier','Publier']);
  expect(filterTasks(tasks, 'xyz')).toEqual([]);
});
```

## Contrôle de la solution

Pour durcir le test, conserve une copie `structuredClone(tasks)` avant l’appel et compare les deux tableaux après.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/25 - Tests Vitest et Testing Library/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/25 - Tests Vitest et Testing Library/TP/TP 02 - Filtrer les tâches sans modifier les données|Relire l'énoncé]].
