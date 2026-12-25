import { useState } from 'react';
import { useTaches } from '../state/TasksContext.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskItem from '../components/TaskItem.jsx';
export default function Taches() {
  const { taches } = useTaches();
  const [recherche, setRecherche] = useState('');
  const [filtre, setFiltre] = useState('toutes');
  const visibles = taches.filter(t => (filtre === 'toutes' || (filtre === 'terminees' ? t.terminee : !t.terminee)) &&
    t.titre.toLocaleLowerCase('fr').includes(recherche.trim().toLocaleLowerCase('fr')));
  return <section className="page"><p className="eyebrow">Atelier interactif</p><h1>Gérer mes tâches</h1>
    <TaskForm />
    <section className="panel"><h2>Liste des tâches</h2>
      <div className="toolbar">
        <div><label htmlFor="filtre-recherche">Rechercher</label><input id="filtre-recherche" value={recherche} onChange={e => setRecherche(e.target.value)} placeholder="Ex. apprendre" /></div>
        <div><label htmlFor="filtre-etat">État</label><select id="filtre-etat" value={filtre} onChange={e => setFiltre(e.target.value)}>
          <option value="toutes">Toutes</option><option value="a-faire">À faire</option><option value="terminees">Terminées</option>
        </select></div>
      </div>
      <p role="status">{visibles.length} résultat(s) sur {taches.length} tâche(s).</p>
      {visibles.length ? <ul className="tasks">{visibles.map(t => <TaskItem key={t.id} tache={t} />)}</ul> : <p className="empty">Aucune tâche ne correspond aux filtres.</p>}
    </section>
  </section>;
}
