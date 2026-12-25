import { Link } from 'react-router';
import { useTaches } from '../state/TasksContext.jsx';
export default function TaskItem({ tache }) {
  const { dispatch } = useTaches();
  return <li className="task-card">
    <div className="task-body">
      <label className="task-check"><input type="checkbox" checked={tache.terminee}
        onChange={() => dispatch({ type: 'basculer', id: tache.id })} />
        <span className={tache.terminee ? 'done' : ''}>{tache.titre}</span></label>
      <p className="task-meta">{tache.categorie}{tache.terminee ? ' · Terminée' : ' · À faire'}</p>
    </div>
    <div className="actions">
      <Link className="button" to={`/taches/${encodeURIComponent(tache.id)}`}>Détail</Link>
      <button className="button danger" type="button" aria-label={`Supprimer ${tache.titre}`}
        onClick={() => { if (window.confirm(`Supprimer « ${tache.titre} » ?`)) dispatch({ type: 'supprimer', id: tache.id }); }}>
        Supprimer
      </button>
    </div>
  </li>;
}
