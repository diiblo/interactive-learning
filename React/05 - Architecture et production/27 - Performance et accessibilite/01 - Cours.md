# Chapitre 27 — Performance, rendu et accessibilité

## Objectifs

- identifier les vrais coûts d'une application React ;
- mesurer avant/après plutôt que mémoriser toutes les optimisations ;
- utiliser `useMemo`, `useCallback`, `memo` et `React.lazy` à bon escient ;
- comprendre LCP, INP et CLS ;
- contrôler les éléments accessibles, le clavier, le focus, le contraste et l'interface mobile ;
- associer audit automatique et vérification humaine.

## 1. Observer le problème, puis optimiser

Le bon ordre est **reproduire → mesurer → isoler → modifier → comparer**. Les React DevTools et leur Profiler montrent les composants qui se rendent ; l'onglet Performance du navigateur aide à distinguer les coûts JS, réseau et rendu.

Une page lente peut venir d'une image gigantesque, d'un traitement de données très coûteux, d'une cascade d'appels réseau ou de composants qui se recalculent trop souvent. Ajouter `memo` partout peut complexifier le code sans améliorer l'expérience.

## 2. Comprendre les outils React

| Technique | Effet | Prudence |
|---|---|---|
| `useMemo` | mettre en cache le résultat d'un calcul | seulement si calcul coûteux ou identité stable utile |
| `useCallback` | stabiliser une fonction fournie en prop | utile avec un enfant optimisé, pas systématique |
| `memo` | éviter certains nouveaux rendus si les props n'ont pas changé | pas une garantie ; le contexte ou l'état local relancent le rendu |
| `React.lazy` / `Suspense` | charger un module à la demande | fournir un état d'attente accessible |
| Pagination/virtualisation | réduire les éléments DOM pour de grandes listes | choisir selon besoins et accessibilité |

React Compiler peut, **s'il est configuré**, appliquer des optimisations de mémoïsation. Ne présume pas qu'il est activé dans ton projet Vite.

## 3. Exemple : filtrer sans recalcul inutilement

```tsx
const shown = useMemo(() => filterTasks(tasks, query), [tasks, query]);
```

`filterTasks` doit rester **pure**. La liste dépend seulement de `tasks` et `query`. Si elle contient trois éléments, ce cache n'accélère probablement rien ; mesure avant de le garder. Utilise la version sans cache comme référence de comportement.

## 4. Exemple : enfant mémorisé + callback stable

```tsx
const toggle = useCallback((id: string) => {
  setTasks(current => current.map(t =>
    t.id === id ? {...t, done: !t.done} : t
  ));
}, []);
```

Dans `TaskItem`, `memo` permet d'éviter certains rerenders de lignes **inchangées**, car `onToggle` est stable et le tableau ne recrée que l'objet modifié. Si tu recrées **tous** les objets tâches à chaque clic, la mémoïsation devient peu utile.

## 5. Réduire le code initial

```tsx
const TaskStats = lazy(() => import('./TaskStats'));
<Suspense fallback={<p role="status">Chargement des statistiques…</p>}>
  <TaskStats total={total} done={done} />
</Suspense>
```

Le chargement différé peut améliorer le chargement initial, mais trop de petits blocs lazy peuvent créer de nouveaux temps d'attente. Vérifie le waterfall réseau et compare une **version de production** (`npm run build && npm run preview`).

## 6. Mesurer l'expérience réelle

**Core Web Vitals :**

- **LCP** (Largest Contentful Paint) : contenu principal chargé ; objectif usuel **≤ 2,5 s**.
- **INP** (Interaction to Next Paint) : réactivité aux interactions ; objectif **≤ 200 ms**.
- **CLS** (Cumulative Layout Shift) : stabilité visuelle ; objectif **≤ 0,1**.

Ces objectifs sont évalués au **75e percentile** sur l'échantillon d'utilisation, pas au jugé à partir d'un seul clic local. Lighthouse donne un audit de laboratoire ; les mesures terrain reflètent mieux les utilisateurs réels. Un test jsdom ne mesure pas ces métriques.

## 7. Accessibilité : le parcours compte

- structurer avec `<header>`, `<main>`, un seul `<h1>` cohérent ;
- associer chaque entrée à un vrai `<label>` et produire des messages d'erreur lisibles ;
- garder un **focus visible** (`:focus-visible`), un ordre de tabulation logique et un lien d'évitement ;
- vérifier contrastes, redimensionnement à 200 %, largeur mobile et pas de défilement horizontal involontaire ;
- suivre `prefers-reduced-motion` ;
- tester la navigation au clavier sans souris et la lecture des annonces.

Dans le laboratoire, on teste `getByRole('checkbox', {name:'Terminer ...'})`, puis `page.keyboard.press('Tab')`. Une suite automatisée `axe-core` détecte certains problèmes. **Aucun audit automatisé ne remplace** la validation réelle au clavier et lecteur d'écran.

## 8. Stratégie de recette

1. Établir une ligne de base (captures, taille du bundle, temps de rendu).
2. Réduire le problème le plus coûteux : pas d'optimisation gratuite.
3. Mesurer de nouveau sur une build de production et dans une fenêtre non biaisée.
4. Lancer tests unitaires et E2E pour éviter les régressions.
5. Vérifier focus, contrastes, erreurs de formulaires, mobile et zoom.

## Ressources

- https://react.dev/reference/react/memo
- https://react.dev/reference/react/useMemo
- https://react.dev/reference/react/useCallback
- https://web.dev/articles/defining-core-web-vitals-thresholds
- https://playwright.dev/docs/intro

## À retenir

**La performance est un résultat mesuré ; l'accessibilité est un comportement vérifié.** Optimise uniquement en gardant les tests fonctionnels et l'expérience utilisateur.
