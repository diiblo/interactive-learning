export type Statut = 'idee' | 'en-cours' | 'termine';
export type Filtre = 'tous' | Statut;
export type Projet = { id: number; nom: string; categorie: string; statut: Statut };
export type CreationProjet = Omit<Projet, 'id'>;
export type ModificationStatut = { id: number; statut: Statut };

export function estProjet(value: unknown): value is Projet {
  if (typeof value !== 'object' || value === null) return false;
  const p = value as Record<string, unknown>;
  return typeof p.id === 'number' && Number.isInteger(p.id)
    && typeof p.nom === 'string' && typeof p.categorie === 'string'
    && (p.statut === 'idee' || p.statut === 'en-cours' || p.statut === 'termine');
}
