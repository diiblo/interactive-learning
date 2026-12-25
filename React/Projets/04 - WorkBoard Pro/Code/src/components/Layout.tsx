import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../auth/AuthProvider';
export function Layout(){
  const {user,logout}=useAuth();const navigate=useNavigate();const [error,setError]=useState('');
  async function signout(){setError('');try{await logout();navigate('/connexion',{replace:true});}catch{setError('Déconnexion impossible. Réessaye.');}}
  return <>
    <a className="skip" href="#contenu">Aller au contenu</a>
    <header><strong>WorkBoard Pro</strong><nav aria-label="Navigation principale">
      <NavLink to="/">Accueil</NavLink>
      {user && <><NavLink to="/tableau-de-bord">Tableau de bord</NavLink><NavLink to="/projets">Projets</NavLink><NavLink to="/workboard">WorkBoard</NavLink></>}
      {user?.role==='admin' && <NavLink to="/administration">Administration</NavLink>}
    </nav><div>{user?<><span>{user.displayName} ({user.role})</span> <button onClick={()=>void signout()}>Déconnexion</button></>:<NavLink to="/connexion">Connexion</NavLink>}</div></header>
    {error && <p role="alert" className="error">{error}</p>}
    <main id="contenu"><Outlet/></main>
    <footer>Laboratoire local de formation · données fictives · pas prêt pour la production</footer>
  </>;
}
