import {useQuery} from '@tanstack/react-query';
import {Link} from 'react-router-dom';
import {api} from '../api/client';
import {useAuth} from '../auth/AuthProvider';
import {completionRate} from '../domain/completion.mjs';
import type {ProjectSummary,ProjectTask} from '../types';

type BoardProject = ProjectSummary & {tasks:ProjectTask[]};
async function loadBoard():Promise<BoardProject[]> {
  const {items}=await api.projects(); // API renvoie seulement les projets autorisés
  return Promise.all(items.map(async project=>({
    ...project,tasks:(await api.tasks(project.id)).items // nouvelle vérification serveur
  })));
}
export function WorkBoardPage(){
  const {user}=useAuth();
  const query=useQuery({queryKey:['workboard',user?.id],queryFn:loadBoard});
  const projects=query.data??[];
  const all=projects.flatMap(p=>p.tasks);
  const todo=projects.flatMap(p=>p.tasks.filter(t=>!t.done).map(t=>({...t,project:p.title})));
  const done=projects.flatMap(p=>p.tasks.filter(t=>t.done).map(t=>({...t,project:p.title})));
  return <section><h1>WorkBoard — Vue de synthèse</h1>
    <p>Les projets et tâches affichés sont d’abord filtrés <strong>sur le serveur</strong> selon la session.</p>
    <button type="button" onClick={()=>void query.refetch()} disabled={query.isFetching}>Actualiser</button>
    {query.isPending?<p role="status">Chargement des projets…</p>:
     query.isError?<p role="alert">Impossible de charger le tableau de bord. Réessaie.</p>:
     <>
       <section className="metrics" aria-label="Indicateurs WorkBoard">
        <article className="card"><h2>Projets visibles</h2><strong>{projects.length}</strong></article>
        <article className="card"><h2>Tâches</h2><strong>{all.length}</strong></article>
        <article className="card"><h2>Progression</h2><strong>{completionRate(all)} %</strong></article>
       </section>
       <div className="board-columns">
        <section className="card"><h2>À faire ({todo.length})</h2><ul>{todo.map(t=><li key={t.id}>
          <strong>{t.title}</strong> <small>— {t.project}</small>
        </li>)}</ul>{todo.length===0&&<p>Aucune tâche en attente</p>}</section>
        <section className="card"><h2>Terminées ({done.length})</h2><ul>{done.map(t=><li key={t.id}>
          <strong>{t.title}</strong> <small>— {t.project}</small>
        </li>)}</ul>{done.length===0&&<p>Aucune tâche terminée</p>}</section>
       </div>
       <h2>Progression par projet</h2>
       <ul>{projects.map(p=><li key={p.id}>{p.title} : {completionRate(p.tasks)} %</li>)}</ul>
       <p><Link to="/projets">Modifier les tâches dans la page Projets</Link>.</p>
     </>}
  </section>;
}
