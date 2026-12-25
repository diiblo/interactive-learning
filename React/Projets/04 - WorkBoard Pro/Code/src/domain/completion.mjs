/** Retourne 0 pour une liste vide ; aucune mutation des tâches. */
export function completionRate(tasks) {
  if (tasks.length === 0) return 0;
  return Math.round(tasks.filter(task => task.done).length / tasks.length * 100);
}
