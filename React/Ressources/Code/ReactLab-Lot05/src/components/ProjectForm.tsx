import { useState, type FormEvent } from 'react';
import type { CreationProjet, Statut } from '../types';

type Props = { onCreate: (input: CreationProjet) => void; busy: boolean };
export function ProjectForm({onCreate,busy}: Props) {
  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState('Frontend');
  const [statut, setStatut] = useState<Statut>('idee');
  const [erreur, setErreur] = useState('');
  function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (nom.trim().length < 3) {setErreur('Trois caractères minimum'); return;}
    if (!categorie.trim()) {setErreur('La catégorie est obligatoire'); return;}
    setErreur(''); onCreate({nom:nom.trim(), categorie:categorie.trim(), statut});
    // Pas d’effacement prématuré : une erreur serveur doit laisser la saisie disponible.
  }
  return <form onSubmit={envoyer} className="panel">
    <h2>Ajouter un projet</h2>
    <label>Nom <input value={nom} onChange={e=>setNom(e.currentTarget.value)} disabled={busy} /></label>
    <label>Catégorie <input value={categorie} onChange={e=>setCategorie(e.currentTarget.value)} disabled={busy} /></label>
    <label>Statut <select value={statut} onChange={e=>setStatut(e.currentTarget.value as Statut)} disabled={busy}>
      <option value="idee">Idée</option><option value="en-cours">En cours</option><option value="termine">Terminé</option>
    </select></label>
    {erreur && <p role="alert">{erreur}</p>}
    <button type="submit" disabled={busy}>{busy?'Enregistrement…':'Créer'}</button>
  </form>;
}
