# Corrigé TP 03 — Observer la fraîcheur et le rafraîchissement

**Objectif :** Configurer `staleTime: 30_000`, afficher `isFetching`, puis comparer le comportement lors de changements de filtre et retours sur l’onglet. Ne pas confondre `staleTime` et `gcTime`.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
const client = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, gcTime: 5 * 60_000, retry: 1 },
  },
});
// Exemple de rendu dans un composant :
const result = useQuery({queryKey: ['projects', statut], queryFn: ({signal}) => listerProjets(statut, signal)});
return <div>{result.isFetching && <small>Synchronisation…</small>}
  {result.isPending ? <p>Chargement</p> : result.isError ?
    <p role="alert">{result.error.message}</p> : <p>{result.data.length} projets</p>}</div>;
```

## Pourquoi cela fonctionne

Le cache peut fournir des données pendant qu’un rafraîchissement réseau s’exécute.

## Vérifications

- Observer les requêtes dans DevTools avec et sans staleTime.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas invalider le cache avant de savoir si la mutation a réussi.

[[03 - Donnees et API/15 - TanStack Query/TP/TP 03 - Observer la fraîcheur et le rafraîchissement|Revenir à l’énoncé]] · [[03 - Donnees et API/15 - TanStack Query/00 - Parcours|Retour au chapitre]]
