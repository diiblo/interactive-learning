const $=id=>document.getElementById(id);
let currentProjectId=null;
function message(text){$('message').textContent=text;}
async function api(path,options={}) {
  const response=await fetch(path,{credentials:'same-origin',...options,
    headers:{...(options.body?{'content-type':'application/json'}:{}),...(options.headers||{})}});
  const body=await response.json();
  if(!response.ok)throw Error(body.error||`Erreur ${response.status}`);
  return body;
}
async function renderProjects() {
  const projects=await api('/api/projects');const list=$('projects');list.replaceChildren();
  for(const p of projects){
    const li=document.createElement('li'),row=document.createElement('div'),name=document.createElement('strong');row.className='line';name.textContent=p.name;
    const open=document.createElement('button');open.textContent='Ouvrir';open.addEventListener('click',()=>openProject(p));
    const del=document.createElement('button');del.textContent='Supprimer';del.addEventListener('click',async()=>{if(!confirm(`Supprimer ${p.name} et ses tâches ?`))return;try{await api(`/api/projects/${p.id}`,{method:'DELETE'});if(currentProjectId===p.id){currentProjectId=null;$('tasks-zone').hidden=true;}await renderProjects();}catch(e){message(e.message)}});
    row.append(name,open,del);li.append(row);list.append(li);
  }
}
async function openProject(p){try{currentProjectId=p.id;$('project-title').textContent=`Tâches : ${p.name}`;$('tasks-zone').hidden=false;await renderTasks();}catch(e){message(e.message)}}
async function renderTasks(){
  const tasks=await api(`/api/projects/${currentProjectId}/tasks`),list=$('tasks');list.replaceChildren();
  for(const t of tasks){const li=document.createElement('li'),row=document.createElement('div'),title=document.createElement('span'),sel=document.createElement('select');row.className='line';title.textContent=t.title;
    for(const status of ['todo','doing','done']){const option=document.createElement('option');option.value=status;option.textContent=status;sel.append(option);}sel.value=t.status;
    sel.addEventListener('change',async()=>{try{await api(`/api/tasks/${t.id}`,{method:'PATCH',body:JSON.stringify({status:sel.value})});message('Statut mis à jour');}catch(e){message(e.message);sel.value=t.status}});
    row.append(title,sel);li.append(row);list.append(li);
  }
}
$('login-form').addEventListener('submit',async event=>{event.preventDefault();const f=new FormData(event.currentTarget);try{await api('/api/login',{method:'POST',body:JSON.stringify({username:f.get('username'),password:f.get('password')})});$('login').hidden=true;$('workspace').hidden=false;message('Session ouverte');event.currentTarget.reset();await renderProjects();}catch(e){message(e.message)}});
$('logout').addEventListener('click',async()=>{try{await api('/api/logout',{method:'POST',body:'{}'});}catch{}$('workspace').hidden=true;$('login').hidden=false;$('tasks-zone').hidden=true;currentProjectId=null;message('Déconnecté');});
$('project-form').addEventListener('submit',async event=>{event.preventDefault();const name=new FormData(event.currentTarget).get('name');try{await api('/api/projects',{method:'POST',body:JSON.stringify({name})});event.currentTarget.reset();await renderProjects();message('Projet créé');}catch(e){message(e.message)}});
$('task-form').addEventListener('submit',async event=>{event.preventDefault();const title=new FormData(event.currentTarget).get('title');try{await api(`/api/projects/${currentProjectId}/tasks`,{method:'POST',body:JSON.stringify({title})});event.currentTarget.reset();await renderTasks();message('Tâche créée');}catch(e){message(e.message)}});
