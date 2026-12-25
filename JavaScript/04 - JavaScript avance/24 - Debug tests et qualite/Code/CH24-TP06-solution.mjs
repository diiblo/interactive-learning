export function applyCommand(tasks,command) {
  const allowed=new Set(['todo','doing','done']);
  if(command.type==='add') {
    const t=command.task;
    if(!t?.id||typeof t.title!=='string'||!t.title.trim()||!allowed.has(t.status)) throw new Error('Tâche invalide');
    if(tasks.some(x=>x.id===t.id)) throw new Error('ID dupliqué');
    return [...tasks,{...t,title:t.title.trim()}];
  }
  if(command.type==='move') {
    if(!allowed.has(command.status)||!tasks.some(x=>x.id===command.id)) throw new Error('Transition invalide');
    return tasks.map(x=>x.id===command.id?{...x,status:command.status}:x);
  }
  if(command.type==='remove') {
    if(!tasks.some(x=>x.id===command.id)) throw new Error('Tâche absente');
    return tasks.filter(x=>x.id!==command.id);
  }
  throw new Error('Commande inconnue');
}
