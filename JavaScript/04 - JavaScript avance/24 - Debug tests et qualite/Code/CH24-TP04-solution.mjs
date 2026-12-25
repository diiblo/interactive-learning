export function moveTask(tasks,id,target) {
  if(!['todo','doing','done'].includes(target)) throw new Error('Statut invalide');
  if(!tasks.some(task=>task.id===id)) throw new Error('Tâche introuvable');
  return tasks.map(task=>task.id===id?{...task,status:target}:task);
}
