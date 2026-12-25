import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { useAuth } from '../auth/AuthProvider';
export function DashboardPage(){
  const {user}=useAuth();const [search,setSearch]=useState('');const [sort,setSort]=useState('title');const [page,setPage]=useState(1);
  useEffect(()=>setPage(1),[search,sort]);
  const query=useQuery({queryKey:['dashboard',user?.id,search,sort,page],queryFn:({signal})=>api.dashboard({search,sort,page,signal}),retry:1});
  const data=query.data;
  return <section><h1>Tableau de bord</h1><p>Les projets sont calculés et filtrés côté API selon ton identité.</p>
    {query.isPending?<p role="status">Chargement…</p>:query.isError?<div role="alert" className="error">Données indisponibles (session expirée ou API arrêtée). <button onClick={()=>void query.refetch()}>Réessayer</button></div>:data&&<>
      <section className="metrics" aria-label="Indicateurs"><article className="card"><h2>Total des projets</h2><strong>{data.summary.total}</strong></article><article className="card"><h2>En cours</h2><strong>{data.summary.active}</strong></article><article className="card"><h2>Terminés</h2><strong>{data.summary.done}</strong></article><article className="card"><h2>Effort total</h2><strong>{data.summary.totalEffort} h</strong></article></section>
      <div className="card"><h2>Répartition</h2><div className="bars" role="img" aria-label={`${data.summary.active} projets actifs et ${data.summary.done} projets terminés`}>
        <div className="bar-row"><span>Actifs</span><span className="bar" style={{width:`${data.summary.total?data.summary.active/data.summary.total*100:0}%`}}/></div>
        <div className="bar-row"><span>Terminés</span><span className="bar done" style={{width:`${data.summary.total?data.summary.done/data.summary.total*100:0}%`}}/></div>
      </div></div>
      <div className="card"><h2>Projets accessibles</h2><div className="filters"><label htmlFor="search">Rechercher<input id="search" value={search} onChange={e=>setSearch(e.target.value)}/></label>
        <label htmlFor="sort">Trier<select id="sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="title">Titre (A-Z)</option><option value="effort_desc">Effort décroissant</option></select></label></div>
        {data.items.length===0?<p>Aucun projet pour ce filtre.</p>:<div className="table-scroll"><table><caption>Résultats ({data.totalFiltered} projet(s))</caption><thead><tr><th scope="col">Projet</th><th scope="col">Statut</th><th scope="col">Effort</th></tr></thead><tbody>{data.items.map(item=><tr key={item.id}><td>{item.title}</td><td>{item.status==='active'?'En cours':'Terminé'}</td><td>{item.effort} h</td></tr>)}</tbody></table></div>}
        <div className="pagination"><button disabled={page<=1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Précédent</button><output aria-live="polite">Page {data.page} / {data.totalPages}</output><button disabled={page>=data.totalPages} onClick={()=>setPage(p=>p+1)}>Suivant</button></div>
      </div>
    </>}
  </section>;
}
