# Corrigé TP 01 — Mettre en place QueryClientProvider

**Objectif :** Installer `@tanstack/react-query`, créer un seul `QueryClient` hors du composant et envelopper `<App />`. Afficher un premier `useQuery` sur `/api/projects`.

## Une solution possible

> Les extraits des premiers ateliers sont à placer dans un composant ou un module approprié. Quand un exercice dépend d’un type ou d’un état défini précédemment, conserve ce contexte. Le TP 15.06 renvoie également au projet complet exécutable.

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
const client = new QueryClient();
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><QueryClientProvider client={client}><App /></QueryClientProvider></React.StrictMode>
);

// Dans App.tsx
const query = useQuery({ queryKey: ['projects'], queryFn: ({ signal }) => listerProjets(signal) });
// Adapter la signature de listerProjets pour transmettre le signal à fetch.
```

## Pourquoi cela fonctionne

Le Provider rend le cache et les hooks accessibles. Le client reste stable entre rendus.

## Vérifications

- La liste charge ; pas d’erreur « No QueryClient set ».
- Relis le type des entrées, la gestion d'une erreur et la séparation des responsabilités.
- Pour les exercices d'API : répète le scénario avec et sans serveur local.

## Erreur à éviter

Ne pas invalider le cache avant de savoir si la mutation a réussi.

[[03 - Donnees et API/15 - TanStack Query/TP/TP 01 - Mettre en place QueryClientProvider|Revenir à l’énoncé]] · [[03 - Donnees et API/15 - TanStack Query/00 - Parcours|Retour au chapitre]]
