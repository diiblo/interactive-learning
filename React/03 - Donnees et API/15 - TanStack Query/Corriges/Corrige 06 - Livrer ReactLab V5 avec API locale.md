# Corrigé TP 06 — Livrer ReactLab V5 avec API locale

**Objectif :** Assembler l’application finale : TypeScript, filtre typé, `useQuery`, créations, modifications, suppressions, états accessibles et bouton de réessai. Lancer client et API dans deux terminaux.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
// Voir la correction intégrale exécutable dans :
// Ressources/Code/ReactLab-Lot05/src/App.tsx
// Ressources/Code/ReactLab-Lot05/src/api/projects.ts
// Ressources/Code/ReactLab-Lot05/src/hooks/useProjects.ts
// Ressources/Code/ReactLab-Lot05/mock-api/server.mjs

// Extrait central :
const { data = [], isPending, isError, error, refetch } = useProjects(statut);
const creation = useCreateProject();
const suppression = useDeleteProject();
// En cas de succès des mutations, le hook invalide ['projects'].
// En cas d’échec, rendre error.message et proposer Réessayer.
// Les exemples couvrent les écrans et les états, pas une authentification.
```

## Pourquoi cela fonctionne

Le code complet fourni sépare API, hooks, composants et interface. Il sert d’étalon après réalisation personnelle.

## Vérifications

- GET, filtre, POST, PATCH et DELETE ; erreurs visibles en cas d’arrêt API ; application responsive.
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas invalider le cache avant de savoir si la mutation a réussi.

[[03 - Donnees et API/15 - TanStack Query/TP/TP 06 - Livrer ReactLab V5 avec API locale|Revenir à l’énoncé]] · [[03 - Donnees et API/15 - TanStack Query/00 - Parcours|Retour au chapitre]]
