import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { creerProjet, listerProjets, modifierStatut, supprimerProjet } from '../api/projects';
import type { Filtre } from '../types';

export function useProjects(filtre: Filtre) {
  return useQuery({
    queryKey: ['projects', filtre],
    queryFn: ({signal}) => listerProjets(filtre, signal),
    staleTime: 30_000,
  });
}
export function useCreateProject() {
  const client = useQueryClient();
  return useMutation({mutationFn: creerProjet,
    onSuccess: () => client.invalidateQueries({queryKey:['projects']})});
}
export function useUpdateStatus() {
  const client = useQueryClient();
  return useMutation({mutationFn: modifierStatut,
    onSuccess: () => client.invalidateQueries({queryKey:['projects']})});
}
export function useDeleteProject() {
  const client = useQueryClient();
  return useMutation({mutationFn: supprimerProjet,
    onSuccess: () => client.invalidateQueries({queryKey:['projects']})});
}
