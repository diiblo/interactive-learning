// Domain : pure functions, no DOM or persistence.
export const STATUSES = Object.freeze(['todo','doing','done']);
export function isStatus(value){ return STATUSES.includes(value); }
function ensureTask(task) {
  if(!task||typeof task.id!=='string'||!task.id.trim()) throw new Error('Identifiant requis');
  if(typeof task.title!=='string'||!task.title.trim()||task.title.trim().length>100) throw new Error('Titre invalide (1 à 100 caractères)');
  if(!isStatus(task.status)) throw new Error('Statut inconnu');
}
export function createTask(id,title,status='todo') {
  const task={id,title:typeof title==='string'?title.trim():title,status};
  ensureTask(task);
  return task;
}
export function addTask(tasks,task) {
  ensureTask(task);
  if(tasks.some(x=>x.id===task.id)) throw new Error('Identifiant déjà utilisé');
  return [...tasks,{...task,title:task.title.trim()}];
}
export function moveTask(tasks,id,status) {
  if(!isStatus(status)) throw new Error('Statut inconnu');
  if(!tasks.some(x=>x.id===id)) throw new Error('Tâche introuvable');
  return tasks.map(task=>task.id===id?{...task,status}:task);
}
export function removeTask(tasks,id) {
  if(!tasks.some(x=>x.id===id)) throw new Error('Tâche introuvable');
  return tasks.filter(task=>task.id!==id);
}
export function selectTasks(tasks,status,query='') {
  const q=query.trim().toLocaleLowerCase();
  return tasks.filter(task=>task.status===status && task.title.toLocaleLowerCase().includes(q));
}
export function countByStatus(tasks) {
  return Object.fromEntries(STATUSES.map(status=>[status,tasks.filter(t=>t.status===status).length]));
}
export function validateSnapshot(value) {
  if(!Array.isArray(value)) return [];
  const ids=new Set();
  const valid=[];
  for(const item of value){
    try {ensureTask(item);if(ids.has(item.id))continue;ids.add(item.id);valid.push({id:item.id,title:item.title.trim(),status:item.status});}catch {/* Ignore one damaged item. */}
  }
  return valid;
}
