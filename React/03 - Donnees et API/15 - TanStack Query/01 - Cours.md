# Chapitre 15 — TanStack Query : cache, synchronisation et mutations

## Objectif

Tu sais utiliser TanStack Query pour lire les données du **serveur**, les mettre en cache, signaler leur fraîcheur et mettre à jour l'interface après une écriture. Tu conserves `useState` pour les interactions locales (champ, filtre) et utilises Query pour les données distantes.

## 1. Pourquoi ajouter TanStack Query ?

Dans le chapitre 14, nous avons écrit manuellement les états de chargement, d'erreur et de succès. Mais une application professionnelle doit également gérer le cache, la reprise après reconnexion, les requêtes concurrentes et le rafraîchissement.

TanStack Query résout ces problèmes **pour les données asynchrones**, pas pour toutes les variables de l'interface. Il ne remplace ni les formulaires React ni les autorisations serveur.

## 2. Installer et fournir QueryClient

```bash
npm install @tanstack/react-query
```

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}><App /></QueryClientProvider>
  </React.StrictMode>,
);
```

Place le client **hors** du rendu du composant racine : recréer un QueryClient à chaque rendu ferait perdre le cache.

## 3. Lire avec useQuery

```tsx
import { useQuery } from '@tanstack/react-query';

function ListeProjets() {
  const query = useQuery({
    queryKey: ['projects'],
    queryFn: ({ signal }) => chargerProjets(signal),
  });

  if (query.isPending) return <p>Chargement…</p>;
  if (query.isError) return <p role="alert">{query.error.message}</p>;
  if (query.data.length === 0) return <p>Aucun projet</p>;
  return <ul>{query.data.map((p) => <li key={p.id}>{p.nom}</li>)}</ul>;
}
```

Une **requête** décrit des données à lire. Sa clé identifie leur version dans le cache. Le `signal` est transmis à Fetch pour prendre en charge l'annulation.

## 4. Les clés de requête dépendent des filtres

```tsx
const [statut, setStatut] = useState<'tous' | Statut>('tous');
const query = useQuery({
  queryKey: ['projects', statut],
  queryFn: ({ signal }) => listerProjets(statut, signal),
});
```

**Erreur classique :** garder `['projects']` alors que la fonction utilise un filtre changeant ; le cache pourrait confondre deux listes. Le filtre reste dans `useState`, mais les résultats dépendent de `queryKey`.

## 5. Comprendre staleTime et gcTime

- `staleTime` : pendant combien de temps les données sont considérées comme **fraîches**. Avec `staleTime: 30_000`, elles restent fraîches pendant 30 secondes après la récupération.
- `gcTime` : durée de conservation des données **inactives** dans le cache avant suppression. Ce n'est pas la même chose que la fraîcheur.
- Par défaut, les données sont immédiatement considérées comme périmées ; une requête périmée peut se recharger lors d'un remontage, d'un retour sur l'onglet ou d'une reconnexion.
- `isPending` indique l'absence de données initiales ; `isFetching` peut aussi être vrai lors d'un rafraîchissement en arrière-plan.

**Expérience :** ouvre deux fois le même filtre, observe les requêtes dans l'onglet Réseau, puis change `staleTime`.

## 6. Écrire avec useMutation et invalider les lectures

```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';

function FormulaireProjet() {
  const client = useQueryClient();
  const creation = useMutation({
    mutationFn: creerProjet,
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['projects'] });
    },
  });
  // L'interface appelle creation.mutate({ nom, categorie, statut }).
}
```

`useMutation` convient aux actions qui modifient le serveur (POST, PATCH, DELETE). Invalider `['projects']` marque les variantes filtrées comme périmées : celles qui sont actives seront réactualisées. La mutation peut échouer ; affiche un message et empêche les doubles clics durant `isPending`.

## 7. Supprimer, modifier et décider de la stratégie de cache

Deux stratégies fréquentes :

1. **Simple et sûre pour débuter** : après succès du PATCH/DELETE, `invalidateQueries` et laisser le serveur redonner l'état réel.
2. **Optimiste, pour les interfaces exigeantes** : mettre le cache à jour immédiatement, sauvegarder l'ancien état et restaurer en cas d'échec. Cette approche demande une gestion attentive des cas concurrents ; elle sera abordée dans les projets avancés.

Ici, préfère la première. Une suppression n'est pas considérée réussie tant que le serveur n'a pas confirmé. L'API locale retourne `204 No Content` en cas de suppression, il ne faut donc **pas** appeler `response.json()` sur ce résultat.

## 8. Mini-architecture du projet

```text
src/types.ts                 → contrat des données
src/api/projects.ts          → HTTP et validation des réponses
src/hooks/useProjects.ts     → Query et mutations
src/components/ProjectForm.tsx → état du formulaire
src/App.tsx                  → interface, filtres et rendu
mock-api/server.mjs          → serveur local de développement
```

**Test manuel :** filtrer, créer un projet dans un autre statut, revenir au filtre initial, modifier le statut, supprimer un projet, couper le serveur, constater l'erreur puis relancer et réessayer.

## À retenir

- `useState` : état local ; `useQuery` : lecture distante ; `useMutation` : écriture distante.
- La clé complète décrit **tous les paramètres** de la requête.
- `staleTime` ≠ `gcTime` ; une réponse en cache n'est pas toujours fraîche.
- Une mutation réussie doit synchroniser le cache avec l'état serveur.

## Passage à la pratique

[[03 - Donnees et API/15 - TanStack Query/00 - Parcours|Parcours et 6 TP du chapitre 15]]
