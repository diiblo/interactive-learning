# Chapitre 12 — Pages et navigation avec React Router

**Objectif :** créer une application React à plusieurs pages, avec liens accessibles, route dynamique et page 404.

## 1. React n'organise pas seul les URL

Dans les premiers lots, les liens `href="#projets"` parcouraient une page unique. Ils ne créaient pas de véritables pages `/taches` ou `/statistiques`. Pour cela, on utilise ici **React Router en mode déclaratif** ; c'est suffisant pour apprendre le routage avant les modes de chargement avancés.

Installer dans le dossier Vite :

```bash
npm install react-router
```

Les versions actuelles exposent `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `Outlet`, `useParams` et `useNavigate` depuis **`react-router`**. Le paquet `react-router-dom` apparaît dans d'anciens tutoriels et concerne d'autres versions ou habitudes d'import.

## 2. Fournir le routeur à l'application

```jsx
import { BrowserRouter } from 'react-router';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter><App /></BrowserRouter>
);
```

`BrowserRouter` suit l'historique des URL du navigateur. Lorsqu'on déploiera plus tard une SPA, l'hébergeur devra renvoyer `index.html` pour les chemins gérés par React Router, sinon un rafraîchissement direct sur `/taches` peut produire une vraie erreur 404 serveur.

## 3. Définir des routes

```jsx
import { Routes, Route } from 'react-router';

function App() {
  return <Routes>
    <Route path="/" element={<Accueil />} />
    <Route path="/taches" element={<Taches />} />
    <Route path="*" element={<PageIntrouvable />} />
  </Routes>;
}
```

Chaque route associe un motif d'URL à un composant React. Une URL dynamique comme `/taches/:id` est lue avec `useParams()`.

## 4. Utiliser les bons liens

```jsx
import { NavLink, Link } from 'react-router';

<nav aria-label="Menu principal">
  <NavLink to="/" end>Accueil</NavLink>
  <NavLink to="/taches">Tâches</NavLink>
</nav>
<Link to="/taches/42">Voir la tâche 42</Link>
```

`Link` permet une navigation client tout en restant un véritable lien HTML accessible ; `NavLink` sait identifier une page active (classe `active` ou fonction `className`). Un élément `<a href="/taches">` demande normalement une nouvelle navigation au serveur et peut perdre l'état en mémoire. En revanche, pour un site externe, conserver `<a href="https://...">`.

## 5. Structurer des mises en page avec `Outlet`

```jsx
import { Outlet } from 'react-router';

function MiseEnPage() {
  return <><EnTete /><main id="contenu"><Outlet /></main><PiedDePage /></>;
}
```

```jsx
<Routes>
  <Route element={<MiseEnPage />}>
    <Route index element={<Accueil />} />
    <Route path="taches" element={<Taches />} />
  </Route>
</Routes>
```

La route parent ne rajoute pas de segment : elle fournit le **layout commun**. Les routes enfants s'affichent à la place de `Outlet`. `index` correspond à l'URL du parent.

## 6. Paramètres, navigation programmée et 404

```jsx
function DetailTache() {
  const { id } = useParams();
  return <p>Identifiant demandé : {id}</p>;
}
```

L'identifiant venant de l'URL est une **chaîne**, à vérifier avant de l'utiliser. Pour rediriger après une validation, `const navigate = useNavigate(); navigate('/taches')` est possible ; pour un clic ordinaire, **préférer `Link`**.

Prévoir systématiquement une route `path="*"` qui explique comment revenir à l'accueil. La navigation au clavier et l'indicateur visuel de page active font partie des critères de recette.

## 7. Éviter les erreurs fréquentes

- `BrowserRouter` absent : `Link` ou `Routes` signale qu'il manque un routeur.
- Mauvais import : suivre la documentation de la version réellement installée.
- Liens écrits sous forme de boutons cliquables : un vrai `Link` est plus accessible.
- Routes enfants non visibles : vérifier la présence de `Outlet`.
- Rafraîchissement `/taches` en production : configurer la réécriture vers `index.html`.
- Une protection d'accès purement frontend n'est **pas** une autorisation serveur.

## 8. Application : TaskFlow

La page **Accueil** affichera les compteurs, **Tâches** permettra de créer et filtrer, **Détail** affichera une tâche par ID, et **À propos** expliquera le fonctionnement et les limites du stockage local. Le tout utilise un provider commun pour ne pas perdre l'état lors des navigations.

**Sources officielles :** [Installation React Router](https://reactrouter.com/start/declarative/installation), [Routes](https://reactrouter.com/start/declarative/routing), [Navigation](https://reactrouter.com/start/declarative/navigating).
