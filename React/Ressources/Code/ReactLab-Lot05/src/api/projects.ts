import { estProjet, type CreationProjet, type Filtre, type ModificationStatut, type Projet } from '../types';

async function verifier(response: Response): Promise<Response> {
  if (!response.ok) {
    let message = `Erreur HTTP ${response.status}`;
    try {
      const data: unknown = await response.json();
      if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string') {
        message = data.message;
      }
    } catch { /* La réponse peut ne pas être du JSON. */ }
    throw new Error(message);
  }
  return response;
}
function lireProjet(value: unknown): Projet {
  if (!estProjet(value)) throw new Error('Réponse du serveur non conforme');
  return value;
}
export async function listerProjets(filtre: Filtre, signal?: AbortSignal): Promise<Projet[]> {
  const params = new URLSearchParams();
  if (filtre !== 'tous') params.set('statut', filtre);
  const suffixe = params.size ? `?${params.toString()}` : '';
  const response = await verifier(await fetch(`/api/projects${suffixe}`, {signal}));
  const value: unknown = await response.json();
  if (!Array.isArray(value) || !value.every(estProjet)) throw new Error('Liste reçue non conforme');
  return value;
}
export async function creerProjet(input: CreationProjet): Promise<Projet> {
  if (input.nom.trim().length < 3) throw new Error('Le nom doit contenir 3 caractères minimum');
  const response = await verifier(await fetch('/api/projects', {
    method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(input),
  }));
  const value: unknown = await response.json();
  return lireProjet(value);
}
export async function modifierStatut(input: ModificationStatut): Promise<Projet> {
  const response = await verifier(await fetch(`/api/projects/${input.id}`, {
    method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({statut:input.statut}),
  }));
  const value: unknown = await response.json();
  return lireProjet(value);
}
export async function supprimerProjet(id: number): Promise<void> {
  await verifier(await fetch(`/api/projects/${id}`, {method:'DELETE'}));
  // 204 No Content : ne pas lire de JSON.
}
