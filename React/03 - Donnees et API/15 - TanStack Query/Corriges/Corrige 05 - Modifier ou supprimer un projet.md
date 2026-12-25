# Corrigé TP 05 — Modifier ou supprimer un projet

**Objectif :** Ajouter une mutation PATCH de statut et une mutation DELETE. Vérifier HTTP 204 pour DELETE et invalider la liste seulement après réussite.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
async function supprimerProjet(id: number): Promise<void> {
  const response = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error(`Suppression refusée (${response.status})`);
  // 204 = réponse sans corps : aucun response.json()
}
async function changerStatut(id: number, statut: Statut): Promise<Projet> {
  const response = await fetch(`/api/projects/${id}`, {
    method: 'PATCH', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({statut}),
  });
  if (!response.ok) throw new Error(`Modification refusée (${response.status})`);
  const donnees: unknown = await response.json();
  if (!estProjet(donnees)) throw new Error('Données incohérentes');
  return donnees;
}
const client = useQueryClient();
const suppression = useMutation({mutationFn: supprimerProjet,
  onSuccess: () => client.invalidateQueries({queryKey: ['projects']}) });
const modification = useMutation({mutationFn: ({id, statut}: {id:number; statut:Statut}) => changerStatut(id, statut),
  onSuccess: () => client.invalidateQueries({queryKey: ['projects']}) });
```

## Pourquoi cela fonctionne

Un code 204 ne contient pas de JSON. Les deux mutations synchronisent les listes filtrées.

## Vérifications

- Statut modifié ; suppression réelle ; aucun message de succès si serveur arrêté.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas invalider le cache avant de savoir si la mutation a réussi.

[[03 - Donnees et API/15 - TanStack Query/TP/TP 05 - Modifier ou supprimer un projet|Revenir à l’énoncé]] · [[03 - Donnees et API/15 - TanStack Query/00 - Parcours|Retour au chapitre]]
