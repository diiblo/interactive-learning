# Corrigé TP 06 — Assembler TaskFlow multipage et tester le parcours

**Chapitre 12** · [[02 - Interactivite et etat/12 - Navigation React Router/TP/TP 06 - Assembler TaskFlow multipage et tester le parcours|Retour à l’énoncé]]

## Une solution possible

```jsx
// src/main.jsx : un Provider qui enveloppe App sous BrowserRouter
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { TachesProvider } from './state/TachesContext.jsx';
import App from './App.jsx';
import './styles.css';
createRoot(document.getElementById('root')).render(
  <BrowserRouter><TachesProvider><App /></TachesProvider></BrowserRouter>
);
// Les pages, actions et composants complets sont dans Projets/01 - TaskFlow/Code/src/.
```

## Pourquoi cela fonctionne

Vérifier les critères du `Projet 01 — Cahier des charges`. Le code de référence complet permet de comparer ton découpage aux modules fournis.

## Vérification concrète

Créer une tâche, naviguer Accueil puis Détail, basculer, rafraîchir, puis supprimer : toutes les pages restent synchronisées.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
