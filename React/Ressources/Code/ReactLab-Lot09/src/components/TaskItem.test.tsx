import { it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskItem from './TaskItem';
it('notifie le parent avec l’identifiant au clic', async () => {
  const user = userEvent.setup(); const toggle = vi.fn();
  render(<TaskItem task={{ id:'x', title:'Inspecter le focus', done:false }} onToggle={toggle} />);
  await user.click(screen.getByRole('checkbox', { name: 'Terminer Inspecter le focus' }));
  expect(toggle).toHaveBeenCalledWith('x');
});
