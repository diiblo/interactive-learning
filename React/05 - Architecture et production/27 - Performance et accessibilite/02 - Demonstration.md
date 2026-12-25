# Démonstration — Mesurer, optimiser, vérifier

## Étape 1 — Établir une ligne de base

Dans `ReactLab-Lot09`, lance `npm run build` puis `npm run preview`. Ouvre les outils Performance et réseau du navigateur. Note le temps et les tailles de ressources.

## Étape 2 — Lire l'optimisation du tableau

```tsx
const shown = useMemo(() => filterTasks(tasks, query), [tasks, query]);
const toggle = useCallback((id: string) => {
  setTasks(current => current.map(task => task.id === id
    ? { ...task, done: !task.done } : task));
}, []);
```

Compare avec la version sans mémoïsation et repère les conditions nécessaires (fonction pure, dépendances correctes, identité stable des objets inchangés).

## Étape 3 — Observer le chargement différé

`TaskStats` est chargé avec `lazy(() => import('./TaskStats'))` et un fallback `role="status"`. Dans l’onglet réseau, observe si un fragment séparé est demandé. La présence d’un chunk ne prouve pas à elle seule un gain de performance.

## Étape 4 — Audit accessible

Exécute `npm run e2e` et repère le test `AxeBuilder`. Parcours aussi toute l’interface au clavier, puis en largeur 390 px et zoom 200 %. Les outils automatiques ne couvrent pas toutes les erreurs.

## Étape 5 — Compte rendu de qualité

Rédige : problème initial, mesure de référence, changement, mesure finale, résultat des tests, limites. Si les performances n'ont pas été mesurées, écris « non mesuré », jamais « optimisé ».

**Contrôle :** l’application doit conserver le même comportement accessible après toute optimisation.
