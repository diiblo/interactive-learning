import { useState } from 'react';
import { ProjectForm } from './components/ProjectForm';
import { ProjectList } from './components/ProjectList';
import { useCreateProject, useDeleteProject, useProjects, useUpdateStatus } from './hooks/useProjects';
import type { Filtre, Statut } from './types';

export default function App() {
  const [filtre, setFiltre] = useState<Filtre>('tous');
  const [recherche, setRecherche] = useState('');
  const projets = useProjects(filtre);
  const creation = useCreateProject();
  const modification = useUpdateStatus();
  const suppression = useDeleteProject();
  const busy = creation.isPending || modification.isPending || suppression.isPending;
  const visibles = (projets.data ?? []).filter(p => p.nom.toLocaleLowerCase('fr').includes(recherche.toLocaleLowerCase('fr')));
  const mutationError = creation.error ?? modification.error ?? suppression.error;

  function onStatus(id: number, statut: Statut) { modification.mutate({id,statut}); }
  function onDelete(id: number) {
    if (window.confirm('Supprimer ce projet ?')) suppression.mutate(id);
  }
  return <main className="layout">
    <header><p className="eyebrow">React · TypeScript · API REST · TanStack Query</p><h1>ReactLab V5</h1>
      <p>Gestion de projets avec API locale et cache de données serveur.</p></header>
    <section aria-label="Filtres" className="toolbar">
      <label>Statut <select value={filtre} onChange={e=>setFiltre(e.currentTarget.value as Filtre)}>
        <option value="tous">Tous</option><option value="idee">Idée</option>
        <option value="en-cours">En cours</option><option value="termine">Terminé</option>
      </select></label>
      <label>Rechercher <input value={recherche} onChange={e=>setRecherche(e.currentTarget.value)} /></label>
      <button type="button" onClick={()=>void projets.refetch()}>Réessayer / actualiser</button>
    </section>
    <section aria-live="polite" aria-label="Liste des projets">
      <h2>Projets {projets.isSuccess ? `(${visibles.length})` : ''}</h2>
      {projets.isFetching && <p className="muted">Synchronisation en cours…</p>}
      {projets.isPending ? <p>Chargement…</p> : projets.isError ?
        <p role="alert">Échec du chargement : {projets.error.message}</p> :
        <ProjectList projets={visibles} busy={busy} onStatus={onStatus} onDelete={onDelete} />}
    </section>
    <ProjectForm busy={busy} onCreate={input=>creation.mutate(input)} />
    {mutationError && <p role="alert">Échec de l’opération : {mutationError.message}</p>}
    {creation.isSuccess && !creation.isPending && <p role="status">Création confirmée par le serveur.</p>}
  </main>;
}
