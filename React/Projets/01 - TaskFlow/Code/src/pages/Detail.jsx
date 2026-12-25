import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { useTaches } from '../state/TasksContext.jsx';
import { validerTitre } from '../state/tasksReducer.js';
function Edition({ tache, dispatch }) {
  const [titre, setTitre] = useState(tache.titre); const [erreur, setErreur] = useState('');
  function modifier(e) { e.preventDefault(); const v = validerTitre(titre);
    if (!v) { setErreur('Entre 3 et 80 caractères.'); return; }
    dispatch({ type: 'modifier', id: tache.id, titre: v }); setErreur('');
  }
  return <form onSubmit={modifier} className="form"><label htmlFor="titre-modifie">Modifier le titre</label>
    <input id="titre-modifie" value={titre} maxLength={80} onChange={e => setTitre(e.target.value)} />
    {erreur && <p className="erreur" role="alert">{erreur}</p>}
    <button className="button primary">Enregistrer</button></form>;
}
export default function Detail() {
  const { id } = useParams(); const { taches, dispatch } = useTaches();
  const tache = taches.find(t => t.id === id);
  if (!tache) return <section className="panel"><h1>Tâche introuvable</h1><p>Elle n’existe pas ou a été supprimée.</p><Link to="/taches">Retour aux tâches</Link></section>;
  return <section className="page"><p className="eyebrow">Détail d’une tâche</p><h1>{tache.titre}</h1>
    <article className="panel"><p><strong>Catégorie :</strong> {tache.categorie}</p><p><strong>État :</strong> {tache.terminee ? 'Terminée' : 'À faire'}</p>
      <p>{tache.description || 'Aucune description.'}</p>
      <Edition key={tache.id} tache={tache} dispatch={dispatch} />
      <Link to="/taches">Retour à la liste</Link></article>
  </section>;
}
