export type Task = { id: string; title: string; done: boolean };
export const STORAGE_KEY = 'reactlab-lot09-tasks';
export const seedTasks: Task[] = [
  { id: 'a', title: 'Tester un composant', done: false },
  { id: 'b', title: 'Écrire un scénario E2E', done: true },
  { id: 'c', title: 'Vérifier l’accessibilité', done: false },
];

export function filterTasks(tasks: Task[], query: string): Task[] {
  const normalized = query.trim().toLocaleLowerCase('fr');
  return tasks.filter((task) => task.title.toLocaleLowerCase('fr').includes(normalized));
}
export function getTaskStats(tasks: Task[]) {
  return { total: tasks.length, done: tasks.filter((task) => task.done).length };
}
function isTask(value: unknown): value is Task {
  return typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'string' &&
    'title' in value && typeof value.title === 'string' &&
    'done' in value && typeof value.done === 'boolean';
}
export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return seedTasks.map((task) => ({ ...task }));
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every(isTask) ? parsed : seedTasks.map((task) => ({ ...task }));
  } catch { return seedTasks.map((task) => ({ ...task })); }
}
