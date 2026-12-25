# Démonstration guidée — Trois pages et un layout

Partir d'un projet Vite existant puis exécuter :

```bash
npm install react-router
```

Dans `main.jsx`, placer `BrowserRouter` autour de l'application. Créer les pages `Accueil.jsx`, `Taches.jsx` et `Introuvable.jsx`, puis le layout :

```jsx
import { NavLink, Outlet } from 'react-router';

function Layout() {
  return <>
    <nav aria-label="Navigation">
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/taches">Tâches</NavLink>
    </nav>
    <main id="contenu"><Outlet /></main>
  </>;
}
```

```jsx
import { Routes, Route } from 'react-router';

function App() {
  return <Routes>
    <Route element={<Layout />}>
      <Route index element={<Accueil />} />
      <Route path="taches" element={<Taches />} />
      <Route path="*" element={<Introuvable />} />
    </Route>
  </Routes>;
}
```

**Recette :** passer d'une page à l'autre sans rechargement, contrôler l'état actif de `NavLink`, saisir `/inconnue` puis vérifier la page 404. Un serveur de développement Vite sait gérer la navigation SPA ; lors du déploiement il faudra une configuration de fallback sur l'hébergeur.
