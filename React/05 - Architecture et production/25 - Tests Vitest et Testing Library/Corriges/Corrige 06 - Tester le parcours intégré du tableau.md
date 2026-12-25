# Corrigé 06 — Tester le parcours intégré du tableau

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Le test d’intégration montre que formulaire, filtre et liste coopèrent. La persistance sera contrôlée en navigateur au chapitre 26.

## Solution de référence

```tsx
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, it, expect } from 'vitest';
import TaskBoard from './TaskBoard';
import { STORAGE_KEY } from '../domain/tasks';
beforeEach(()=>localStorage.removeItem(STORAGE_KEY));
it('crée et filtre', async()=>{
  const user=userEvent.setup(); render(<TaskBoard/>);
  await user.type(screen.getByRole('textbox',{name:'Nouvelle tâche'}),'Rendre le formulaire lisible');
  await user.click(screen.getByRole('button',{name:'Ajouter'}));
  await user.type(screen.getByRole('searchbox',{name:'Rechercher une tâche'}),'lisible');
  expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(1);
  const checkbox=screen.getByRole('checkbox',{name:'Terminer Rendre le formulaire lisible'});
  await user.click(checkbox);
  expect(checkbox).toBeChecked();
});
```

## Contrôle de la solution

Une erreur réelle dans un composant ne doit pas être masquée par un mock : évite de mocker `TaskForm` ou `TaskItem` dans cet exercice.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/25 - Tests Vitest et Testing Library/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/25 - Tests Vitest et Testing Library/TP/TP 06 - Tester le parcours intégré du tableau|Relire l'énoncé]].
