export function createBoardService({repository,events}) {
  const allowed=new Set(['todo','doing','done']);
  return {
    add(task){
      if(!task?.id || typeof task.title!=='string' || !task.title.trim()) throw new Error('Tâche invalide');
      if(!allowed.has(task.status)) throw new Error('Statut invalide');
      if(repository.all().some(x=>x.id===task.id)) throw new Error('Identifiant déjà utilisé');
      repository.save({...task,title:task.title.trim()}); events.emit('changed',repository.all());
    },
    move(id,status){
      if(!allowed.has(status)) throw new Error('Statut invalide');
      const task=repository.all().find(x=>x.id===id);
      if(!task) throw new Error('Tâche introuvable');
      repository.save({...task,status});events.emit('changed',repository.all());
    }
  };
}
