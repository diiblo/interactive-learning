import { useState } from 'react';

const valeurInitiale = { titre: '', description: '', categorie: 'Web', niveau: 'debutant', publie: true };
export default function ProjectForm({ onAjouter }) {
  const [form, setForm] = useState(valeurInitiale);
  const [erreurs, setErreurs] = useState({});
  const [message, setMessage] = useState('');
  function changer(nom, valeur) {
    setForm(prev => ({ ...prev, [nom]: valeur }));
    setErreurs(prev => ({ ...prev, [nom]: undefined }));
    setMessage('');
  }
  function soumettre(e) {
    e.preventDefault();
    const err = {};
    if (form.titre.trim().length < 3) err.titre = 'Au moins 3 caractères.';
    if (form.description.trim().length < 10) err.description = 'Au moins 10 caractères.';
    setErreurs(err);
    if (Object.keys(err).length) return;
    onAjouter({ ...form, titre: form.titre.trim(), description: form.description.trim(), categorie: form.categorie.trim(), id: crypto.randomUUID(), favori: false });
    setForm(valeurInitiale);
    setMessage('Projet ajouté dans cette session.');
  }
  return <form className="project-form" onSubmit={soumettre} noValidate>
    <div className="form-row"><label htmlFor="titre-projet">Titre du projet</label>
      <input id="titre-projet" value={form.titre} onChange={e => changer('titre', e.target.value)} aria-invalid={Boolean(erreurs.titre)} aria-describedby={erreurs.titre ? 'erreur-titre' : undefined} maxLength={80} />
      {erreurs.titre && <p className="form-error" id="erreur-titre" role="alert">{erreurs.titre}</p>}</div>
    <div className="form-row"><label htmlFor="description-projet">Description</label>
      <textarea id="description-projet" rows="3" value={form.description} onChange={e => changer('description', e.target.value)} aria-invalid={Boolean(erreurs.description)} aria-describedby={erreurs.description ? 'erreur-description' : undefined} maxLength={400} />
      {erreurs.description && <p className="form-error" id="erreur-description" role="alert">{erreurs.description}</p>}</div>
    <div className="form-grid"><div className="form-row"><label htmlFor="categorie-nouvelle">Catégorie</label>
      <select id="categorie-nouvelle" value={form.categorie} onChange={e => changer('categorie', e.target.value)}><option value="Web">Web</option><option value="Productivité">Productivité</option><option value="Autre">Autre</option></select></div>
      <div className="form-row"><label htmlFor="niveau-nouveau">Niveau</label>
      <select id="niveau-nouveau" value={form.niveau} onChange={e => changer('niveau', e.target.value)}><option value="debutant">Débutant</option><option value="avance">Avancé</option></select></div></div>
    <label className="check"><input type="checkbox" checked={form.publie} onChange={e => changer('publie', e.target.checked)} /> Publié dans la galerie</label>
    <button className="button-primary" type="submit">Ajouter le projet</button>
    <p role="status" aria-live="polite">{message}</p>
  </form>;
}
