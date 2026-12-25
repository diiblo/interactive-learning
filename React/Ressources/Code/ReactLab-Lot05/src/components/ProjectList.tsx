import type { Projet, Statut } from '../types';
type Props = { projets: Projet[]; busy:boolean; onStatus:(id:number, statut:Statut)=>void; onDelete:(id:number)=>void };
export function ProjectList({projets,busy,onStatus,onDelete}: Props) {
  if (projets.length === 0) return <p>Aucun projet pour ce filtre.</p>;
  return <ul className="projects">{projets.map(p => <li key={p.id} className="panel">
    <div><h3>{p.nom}</h3><p>{p.categorie}</p></div>
    <label>Statut
      <select value={p.statut} disabled={busy} onChange={e=>onStatus(p.id,e.currentTarget.value as Statut)}>
        <option value="idee">Idée</option><option value="en-cours">En cours</option><option value="termine">Terminé</option>
      </select>
    </label>
    <button className="danger" disabled={busy} onClick={()=>onDelete(p.id)} aria-label={`Supprimer ${p.nom}`}>Supprimer</button>
  </li>)}</ul>;
}
