export function createTaskService(repo) {
  if(!repo || typeof repo.add!=='function' || typeof repo.list!=='function') throw new TypeError('Dépôt invalide');
  return {
    create(title){
      if(typeof title!=='string' || title.trim().length<2) throw new Error('Titre trop court');
      return repo.add(title.trim());
    },
    list(){return repo.list();}
  };
}
