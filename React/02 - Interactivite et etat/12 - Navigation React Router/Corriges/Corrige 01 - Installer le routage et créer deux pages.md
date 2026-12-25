# Corrigé TP 01 — Installer le routage et créer deux pages

**Chapitre 12** · [[02 - Interactivite et etat/12 - Navigation React Router/TP/TP 01 - Installer le routage et créer deux pages|Retour à l’énoncé]]

## Une solution possible

```jsx
// src/main.jsx
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
// src/App.jsx
import { Routes, Route } from 'react-router';
function Accueil() { return <h1>Accueil</h1>; }
function Taches() { return <h1>Mes tâches</h1>; }
export default function App() {
  return <Routes><Route path="/" element={<Accueil />} /><Route path="/taches" element={<Taches />} /></Routes>;
}
```

## Pourquoi cela fonctionne

Installer d’abord `npm install react-router`. Le routeur détermine quel composant correspond à l’URL.

## Vérification concrète

Entrer `/taches` puis revenir à `/` sans recharger ; les deux pages apparaissent correctement.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
