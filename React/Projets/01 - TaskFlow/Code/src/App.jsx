import { Link, NavLink, Outlet, Route, Routes } from 'react-router';
import Accueil from './pages/Accueil.jsx';
import Taches from './pages/Taches.jsx';
import Detail from './pages/Detail.jsx';
import APropos from './pages/APropos.jsx';
function Layout() {
  return <div className="app-shell">
    <a className="skip" href="#main">Aller au contenu</a>
    <header className="site-header"><div className="container header-content">
      <Link className="brand" to="/">TaskFlow<span>.</span></Link>
      <nav aria-label="Navigation principale">
        <NavLink end to="/">Accueil</NavLink>
        <NavLink to="/taches">Tâches</NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
      </nav></div></header>
    <main className="container" id="main"><Outlet /></main>
    <footer className="site-footer">TaskFlow · Projet 01 · React Learning by Doing</footer>
  </div>;
}
function Introuvable() { return <section className="panel"><h1>Page introuvable</h1><p>Cette adresse n’existe pas.</p><Link to="/">Retour à l’accueil</Link></section>; }
export default function App() { return <Routes>
  <Route element={<Layout />}>
    <Route index element={<Accueil />} />
    <Route path="taches" element={<Taches />} />
    <Route path="taches/:id" element={<Detail />} />
    <Route path="a-propos" element={<APropos />} />
    <Route path="*" element={<Introuvable />} />
  </Route>
</Routes>; }
