import { useState } from 'react';
import { useTaches } from '../state/TasksContext.jsx';
import { validerTitre } from '../state/tasksReducer.js';
const categories = ['Personnel', 'Études', 'Développement'];
export default function TaskForm() {
  const [titre, setTitre] = useState(''); const [description, setDescription] = useState('');
  const [categorie, setCategorie] = useState('Personnel'); const [erreur, setErreur] = useState('');
  const { dispatch } = useTaches();
  function ajouter(e) {
    e.preventDefault(); const valide = validerTitre(titre);
    if (!valide) { setErreur('Le titre doit comporter de 3 à 80 caractères.'); return; }
    dispatch({ type: 'ajouter', id: crypto.randomUUID(), titre: valide, description: description.slice(0, 400), categorie });
    setTitre(''); setDescription(''); setCategorie('Personnel'); setErreur('');
  }
  return <form className="panel form" onSubmit={ajouter} noValidate>
    <h2>Nouvelle tâche</h2>
    <div><label htmlFor="nouveau-titre">Titre *</label>
      <input id="nouveau-titre" value={titre} maxLength={80} aria-invalid={Boolean(erreur)}
        aria-describedby={erreur ? 'erreur-titre' : undefined} onChange={e => { setTitre(e.target.value); if (erreur) setErreur(''); }} />
      {erreur && <p id="erreur-titre" role="alert" className="erreur">{erreur}</p>}</div>
    <div><label htmlFor="nouvelle-desc">Description (facultative)</label>
      <textarea id="nouvelle-desc" value={description} maxLength={400} rows={3} onChange={e => setDescription(e.target.value)} /></div>
    <div><label htmlFor="nouvelle-cat">Catégorie</label><select id="nouvelle-cat" value={categorie} onChange={e => setCategorie(e.target.value)}>
      {categories.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
    <button className="button primary" type="submit">Ajouter la tâche</button>
  </form>;
}
