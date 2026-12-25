# Corrigé 05 — Valider une erreur et un composant enfant

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Un test d’erreur et un test de communication protègent deux risques indépendants.

## Solution de référence

```tsx
it('refuse une saisie vide', async () => {
  const user=userEvent.setup(); const add=vi.fn();
  render(<TaskForm onAdd={add}/>);
  await user.click(screen.getByRole('button',{name:'Ajouter'}));
  expect(add).not.toHaveBeenCalled();
  expect(screen.getByRole('alert')).toHaveTextContent('obligatoire');
});
it('notifie le parent', async () => {
  const user=userEvent.setup(); const toggle=vi.fn();
  render(<TaskItem task={{id:'x',title:'Clavier',done:false}} onToggle={toggle}/>);
  await user.click(screen.getByRole('checkbox',{name:'Terminer Clavier'}));
  expect(toggle).toHaveBeenCalledWith('x');
});
```

## Contrôle de la solution

Imports nécessaires : `it`, `expect`, `vi` depuis Vitest ; `render`, `screen` de Testing Library ; `userEvent`, `TaskForm` et `TaskItem`.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/25 - Tests Vitest et Testing Library/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/25 - Tests Vitest et Testing Library/TP/TP 05 - Valider une erreur et un composant enfant|Relire l'énoncé]].
