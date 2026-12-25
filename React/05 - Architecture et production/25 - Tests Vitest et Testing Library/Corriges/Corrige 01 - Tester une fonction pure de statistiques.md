# Corrigé 01 — Tester une fonction pure de statistiques

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Teste les règles métier directement : moins d’éléments intermédiaires, et des échecs plus faciles à comprendre.

## Solution de référence

```ts
import { it, expect } from 'vitest';
import { getTaskStats, type Task } from './tasks';
const tasks: Task[] = [
  {id:'1',title:'Rédiger',done:true},
  {id:'2',title:'Tester',done:false},
  {id:'3',title:'Publier',done:false},
];
it('compte les tâches', () => {
  expect(getTaskStats(tasks)).toEqual({total:3,done:1});
});
it('gère le tableau vide', () => {
  expect(getTaskStats([])).toEqual({total:0,done:0});
});
```

## Contrôle de la solution

En changeant volontairement `done` en `false` pour la première tâche, le test attendu doit échouer : c’est la preuve qu’il détecte une régression.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/25 - Tests Vitest et Testing Library/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/25 - Tests Vitest et Testing Library/TP/TP 01 - Tester une fonction pure de statistiques|Relire l'énoncé]].
