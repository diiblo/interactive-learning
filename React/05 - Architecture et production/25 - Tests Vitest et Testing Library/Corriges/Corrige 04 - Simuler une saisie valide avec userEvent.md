# Corrigé 04 — Simuler une saisie valide avec userEvent

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Nous ne vérifions pas l’implémentation du state interne : seulement la donnée transmise et ce que l’utilisateur voit.

## Solution de référence

```tsx
import { it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskForm from './TaskForm';
it('soumet un titre nettoyé', async () => {
  const user = userEvent.setup();
  const onAdd = vi.fn(); render(<TaskForm onAdd={onAdd} />);
  const input=screen.getByRole('textbox',{name:'Nouvelle tâche'});
  await user.type(input,'  Vérifier la navigation  ');
  await user.click(screen.getByRole('button',{name:'Ajouter'}));
  expect(onAdd).toHaveBeenCalledWith('Vérifier la navigation');
  expect(input).toHaveValue('');
});
```

## Contrôle de la solution

Retire volontairement le `trim()` dans le composant et observe quelle assertion échoue.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/25 - Tests Vitest et Testing Library/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/25 - Tests Vitest et Testing Library/TP/TP 04 - Simuler une saisie valide avec userEvent|Relire l'énoncé]].
