import { useState, type FormEvent } from 'react';
type Props = { onAdd: (title: string) => void };
export default function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = title.trim();
    if (!cleaned) { setError('Le titre est obligatoire'); return; }
    onAdd(cleaned);
    setTitle('');
    setError('');
  }
  return <form onSubmit={submit} noValidate>
    <div className="form-row">
      <label htmlFor="task-title">Nouvelle tâche</label>
      <input id="task-title" value={title} onChange={(event) => { setTitle(event.target.value); if (error) setError(''); }}
        aria-invalid={Boolean(error)} aria-describedby={error ? 'task-error' : undefined} />
      <button type="submit">Ajouter</button>
    </div>
    {error && <p id="task-error" role="alert">{error}</p>}
  </form>;
}
