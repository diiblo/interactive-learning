import { Link } from 'react-router';
import { useTaches } from '../state/TasksContext.jsx';
export default function Accueil() {
  const { taches } = useTaches();
  const terminees = taches.filter(t => t.terminee).length;
  const restantes = taches.length - terminees;
  return <section className="page"><p className="eyebrow">Tableau de bord</p><h1>Mes tâches en un coup d'œil</h1>
    <p>Une application pour réviser React en faisant.</p>
    <div className="stats">
      <article className="stat"><strong>{taches.length}</strong><span>Au total</span></article>
      <article className="stat"><strong>{terminees}</strong><span>Terminées</span></article>
      <article className="stat"><strong>{restantes}</strong><span>À faire</span></article>
    </div>
    <Link className="button primary" to="/taches">Gérer les tâches</Link>
  </section>;
}
