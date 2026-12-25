import { useCallback, useEffect, useReducer, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import { useAuth } from '../auth/AuthProvider';
import { useProjectSocket } from '../hooks/useProjectSocket';
import type { ProjectEvent } from '../types';
function checkFile(file:File):string|null{
 if(!/\.(txt|csv)$/i.test(file.name))return 'Seuls les fichiers .txt ou .csv sont acceptés';
 if(file.size===0)return 'Le fichier est vide';
 if(file.size>65536)return 'Fichier trop volumineux (64 Ko maximum)';
 return null;
}
export function ProjectsPage(){
 const {user}=useAuth(),queryClient=useQueryClient();
 const projects=useQuery({queryKey:['projects',user?.id],queryFn:api.projects});
 const [projectId,setProjectId]=useState<number|null>(null);
 const [file,setFile]=useState<File|null>(null),[error,setError]=useState(''),[message,setMessage]=useState('');
 const [title,setTitle]=useState(''),[busy,setBusy]=useState(false);
 const [generation,reconnect]=useReducer(x=>x+1,0);
 useEffect(()=>{if(projectId===null&&projects.data?.items.length)setProjectId(projects.data.items[0].id);},[projectId,projects.data]);
 const files=useQuery({queryKey:['files',projectId],queryFn:()=>api.files(projectId!),enabled:projectId!==null});
 const tasks=useQuery({queryKey:['tasks',projectId],queryFn:()=>api.tasks(projectId!),enabled:projectId!==null});
 const onEvent=useCallback((event:ProjectEvent)=>{
  if(event.projectId!==projectId)return;
  if(event.type==='file:added')void queryClient.invalidateQueries({queryKey:['files',projectId]});
  if(event.type==='task:changed')void queryClient.invalidateQueries({queryKey:['tasks',projectId]});
  setMessage('Activité reçue : données actualisées');
 },[projectId,queryClient]);
 const status=useProjectSocket(projectId,Boolean(user),onEvent,generation);
 async function upload(){if(!file||projectId===null)return;
  const problem=checkFile(file);setError(problem??'');if(problem)return;
  setBusy(true);setMessage('');try{await api.addFile(projectId,file);setFile(null);setMessage('Document ajouté');
   await queryClient.invalidateQueries({queryKey:['files',projectId]});
  }catch(e){setError(e instanceof Error?e.message:'Envoi impossible');}finally{setBusy(false);}}
 async function addTask(){if(projectId===null||!title.trim())return;
  setBusy(true);setError('');try{await api.addTask(projectId,title.trim());setTitle('');
   await queryClient.invalidateQueries({queryKey:['tasks',projectId]});
  }catch(e){setError(e instanceof Error?e.message:'Erreur lors de la création');}finally{setBusy(false);}}
 async function setDone(taskId:string,done:boolean){if(projectId===null)return;
  setError('');try{await api.changeTask(projectId,taskId,done);
   await queryClient.invalidateQueries({queryKey:['tasks',projectId]});}
  catch(e){setError(e instanceof Error?e.message:'Impossible de modifier la tâche');}}
 return <section><h1>Projets et activité</h1><p>Les droits sont vérifiés côté serveur avant l'accès aux données.</p>
 {projects.isPending?<p role="status">Chargement…</p>:projects.isError?<p role="alert">Liste indisponible <button onClick={()=>void projects.refetch()}>Réessayer</button></p>:
 <div className="card"><label htmlFor="project">Projet accessible</label>{' '}
  <select id="project" value={projectId??''} onChange={e=>{setProjectId(Number(e.target.value));setError('');setFile(null);setMessage('');}}>
    {projects.data?.items.map(p=><option key={p.id} value={p.id}>{p.title}</option>)}
  </select><p>Canal temps réel : <strong>{status}</strong> <button type="button" onClick={reconnect}>Reconnecter</button></p></div>}
 {projectId!==null&&<>
 <div className="card"><h2>Tâches</h2>
  {tasks.isPending?<p>Chargement des tâches…</p>:tasks.isError?<p role="alert">Tâches indisponibles</p>:<ul>
   {tasks.data?.items.map(t=><li key={t.id}><label><input type="checkbox" checked={t.done} onChange={e=>void setDone(t.id,e.target.checked)}/> {t.title}</label></li>)}
  </ul>}
  <form onSubmit={e=>{e.preventDefault();void addTask();}}><label htmlFor="new-task">Nouvelle tâche</label>{' '}
   <input id="new-task" maxLength={80} required value={title} onChange={e=>setTitle(e.target.value)}/>{' '}
   <button disabled={busy||!title.trim()}>Ajouter</button></form></div>
 <div className="card"><h2>Documents texte</h2>
  {files.isPending?<p>Chargement des documents…</p>:files.isError?<p role="alert">Documents indisponibles</p>:
   <ul>{files.data?.items.length?files.data.items.map(f=><li key={f.id}>{f.originalName} ({f.bytes} octets) {' '}
    <button type="button" onClick={()=>void api.downloadFile(projectId,f.id).catch(()=>setError('Téléchargement refusé'))}>Télécharger</button></li>):<li>Aucun document</li>}</ul>}
  <label htmlFor="attachment">Joindre un fichier .txt ou .csv (64 Ko max)</label>{' '}
  <input id="attachment" type="file" accept=".txt,.csv" onChange={e=>setFile(e.target.files?.[0]??null)}/>{' '}
  <button type="button" disabled={!file||busy} onClick={()=>void upload()}>Envoyer</button></div>
 </>}
 {error&&<p role="alert" className="error">{error}</p>}{message&&<p role="status">{message}</p>}
 </section>;
}
