import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import { filterTasks, getTaskStats, loadTasks, seedTasks, STORAGE_KEY, type Task } from '../domain/tasks';
const TaskStats = lazy(() => import('./TaskStats'));
export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [query, setQuery] = useState('');
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }, [tasks]);
  const shown = useMemo(() => filterTasks(tasks, query), [tasks, query]);
  const stats = useMemo(() => getTaskStats(tasks), [tasks]);
  const add = useCallback((title: string) => {
    setTasks((current) => [...current, { id: globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}-${Math.random()}`, title, done: false }]);
  }, []);
  const toggle = useCallback((id: string) => {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }, []);
  function reset() { setTasks(seedTasks.map((task) => ({ ...task }))); setQuery(''); }
  return <section aria-labelledby="board-heading">
    <h2 id="board-heading">Tableau des tâches</h2>
    <TaskForm onAdd={add} />
    <div className="search"><label htmlFor="search">Rechercher une tâche</label>
      <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
    <Suspense fallback={<p role="status">Chargement des statistiques…</p>}>
      <TaskStats total={stats.total} done={stats.done} />
    </Suspense>
    {shown.length ? <ul className="task-list">{shown.map((task) => <TaskItem key={task.id} task={task} onToggle={toggle} />)}</ul>
      : <p role="status">Aucune tâche trouvée</p>}
    <button type="button" className="secondary" onClick={reset}>Réinitialiser les données</button>
  </section>;
}
