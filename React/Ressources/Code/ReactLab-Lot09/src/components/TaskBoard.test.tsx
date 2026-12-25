import { beforeEach, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskBoard from './TaskBoard';
import { STORAGE_KEY } from '../domain/tasks';
beforeEach(() => { localStorage.removeItem(STORAGE_KEY); });
it('ajoute et filtre une tâche depuis l’interface', async () => {
  const user = userEvent.setup(); render(<TaskBoard />);
  await user.type(screen.getByRole('textbox', { name:'Nouvelle tâche' }), 'Publier les tests');
  await user.click(screen.getByRole('button', { name:'Ajouter' }));
  await user.type(screen.getByRole('searchbox', { name:'Rechercher une tâche' }), 'Publier');
  const list = screen.getByRole('list');
  expect(within(list).getAllByRole('listitem')).toHaveLength(1);
  expect(within(list).getByText('Publier les tests')).toBeInTheDocument();
});
it('permet de terminer une tâche', async () => {
  const user = userEvent.setup(); render(<TaskBoard />);
  const checkbox = screen.getByRole('checkbox', { name:'Terminer Tester un composant' });
  await user.click(checkbox);
  expect(checkbox).toBeChecked();
});
