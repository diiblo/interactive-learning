# Corrigé TP 03 — Factoriser un layout avec Outlet

**Chapitre 12** · [[02 - Interactivite et etat/12 - Navigation React Router/TP/TP 03 - Factoriser un layout avec Outlet|Retour à l’énoncé]]

## Une solution possible

```jsx
import { Outlet, Routes, Route, NavLink } from 'react-router';
function Layout() { return <><header><nav><NavLink to="/" end>Accueil</NavLink> <NavLink to="/taches">Tâches</NavLink></nav></header><main><Outlet /></main><footer>TaskFlow</footer></>; }
function Accueil() { return <h1>Accueil</h1>; }
function Taches() { return <h1>Tâches</h1>; }
function APropos() { return <h1>À propos</h1>; }
export default function App() { return <Routes><Route element={<Layout />}>
  <Route index element={<Accueil />} />
  <Route path="taches" element={<Taches />} />
  <Route path="a-propos" element={<APropos />} />
</Route></Routes>; }
```

## Pourquoi cela fonctionne

La route index affiche l’accueil à `/`. `Outlet` sert de point d’insertion pour les routes enfants.

## Vérification concrète

Naviguer sur les trois routes : l’en-tête/pied de page restent identiques ; seul le contenu central change.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
