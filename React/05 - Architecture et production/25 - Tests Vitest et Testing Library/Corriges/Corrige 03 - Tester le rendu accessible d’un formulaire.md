# Corrigé 03 — Tester le rendu accessible d’un formulaire

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

La requête accessible documente simultanément le comportement et la qualité du balisage.

## Solution de référence

```tsx
import { expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import TaskForm from './TaskForm';
it('rend une saisie et une action nommées', () => {
  render(<TaskForm onAdd={() => {}} />);
  expect(screen.getByRole('textbox', {name:'Nouvelle tâche'}))
    .toBeInTheDocument();
  expect(screen.getByRole('button', {name:'Ajouter'}))
    .toBeInTheDocument();
});
```

## Contrôle de la solution

Teste une suppression temporaire du `<label>` : le contrôle n’a plus son nom accessible et le test le signale.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/25 - Tests Vitest et Testing Library/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/25 - Tests Vitest et Testing Library/TP/TP 03 - Tester le rendu accessible d’un formulaire|Relire l'énoncé]].
