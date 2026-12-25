import { it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskForm from './TaskForm';
it('soumet le titre nettoyé et vide la saisie', async () => {
  const user = userEvent.setup(); const add = vi.fn();
  render(<TaskForm onAdd={add} />);
  await user.type(screen.getByRole('textbox', { name: 'Nouvelle tâche' }), '  Vérifier la page  ');
  await user.click(screen.getByRole('button', { name: 'Ajouter' }));
  expect(add).toHaveBeenCalledWith('Vérifier la page');
  expect(screen.getByRole('textbox', { name: 'Nouvelle tâche' })).toHaveValue('');
});
it('refuse une tâche vide avec un message accessible', async () => {
  const user = userEvent.setup(); const add = vi.fn();
  render(<TaskForm onAdd={add} />);
  await user.click(screen.getByRole('button', { name: 'Ajouter' }));
  expect(add).not.toHaveBeenCalled();
  expect(screen.getByRole('alert')).toHaveTextContent('Le titre est obligatoire');
});
