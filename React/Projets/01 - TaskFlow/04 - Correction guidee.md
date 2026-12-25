# TaskFlow — Correction guidée

## 1. Les fichiers à ouvrir dans l'ordre

1. `Code/src/state/tasksReducer.js` — données initiales, validation du titre, actions pures.
2. `Code/src/state/TasksContext.jsx` — un `useReducer` partagé et un effet d'enregistrement.
3. `Code/src/main.jsx` — `BrowserRouter` et `TachesProvider` au-dessus des pages.
4. `Code/src/App.jsx` — routes et layout commun.
5. `Code/src/components/TaskForm.jsx` — formulaire contrôlé et validation.
6. `Code/src/pages/Taches.jsx` et `Code/src/components/TaskItem.jsx` — filtres et actions.
7. `Code/src/pages/Accueil.jsx` — trois compteurs calculés depuis la liste.
8. `Code/src/pages/Detail.jsx` — lecture par `useParams`, édition et cas introuvable.

## 2. Choix techniques expliqués

**Un seul état source pour les tâches.** Le tableau dans le provider alimente le tableau de bord et la liste. Cela évite de synchroniser plusieurs copies.

**`useReducer` plutôt qu'un enchaînement de `setState`.** Les transitions sont nommées et testables séparément. La fonction ne doit effectuer aucune entrée-sortie.

**`useEffect` pour le stockage.** `localStorage` n'appartient pas à React. On lit une fois avec l'initialisation paresseuse, puis on sauvegarde quand `taches` change. En `StrictMode`, la sauvegarde répétée de la même valeur ne produit pas de doublon.

**Context pour partager.** Les pages consomment `useTaches()` ; la chaîne de recherche et le filtre sont locaux à `Taches` car les autres pages n'en ont pas besoin.

**Navigation accessible.** `NavLink` marque la route active ; `Link` sert aux navigations utilisateur ; la page 404 et la page détail inconnue ont des messages distincts.

## 3. Limites assumées

Le stockage local n'est ni authentifié ni protégé : les données sont uniquement sur l'appareil. La confirmation native `window.confirm` est simple mais remplacée plus tard par une interface plus soignée. Les tests automatisés, un backend et la synchronisation distante ne font pas partie de ce lot.

## 4. Exécution

Depuis `Projets/01 - TaskFlow/Code/` :

```bash
npm install
npm run dev
npm run build
```

Rejouer la grille de [[Projets/01 - TaskFlow/03 - Recette et evaluation|recette et évaluation]] dans le coffre Obsidian.
