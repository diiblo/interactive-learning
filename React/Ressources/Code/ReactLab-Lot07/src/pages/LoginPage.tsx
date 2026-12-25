import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
export function LoginPage(){
  const [email,setEmail]=useState('demo@local.test');const [password,setPassword]=useState('demo1234');
  const [error,setError]=useState('');const [busy,setBusy]=useState(false);
  const {user,login}=useAuth();const navigate=useNavigate();const location=useLocation();
  const destination=(location.state as {from?:unknown}|null)?.from;
  async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError('');try{await login(email,password);navigate(typeof destination==='string' && destination.startsWith('/') && !destination.startsWith('//')?destination:'/tableau-de-bord',{replace:true});}catch{setError('Identifiants invalides ou serveur indisponible.');}finally{setBusy(false);}}
  if(user)return <Navigate to="/tableau-de-bord" replace/>;
  return <section className="card form-card"><h1>Connexion de démonstration</h1><p>Cette application fonctionne seulement en local. Ne saisis aucun vrai mot de passe.</p>
    <form onSubmit={e=>void submit(e)}><label htmlFor="email">Adresse de démonstration</label><input id="email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/>
    <label htmlFor="password">Mot de passe</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/>
    {error&&<p role="alert" className="error">{error}</p>}<button type="submit" disabled={busy}>{busy?'Connexion…':'Se connecter'}</button></form>
    <p className="hint">Compte membre : demo@local.test / demo1234<br/>Compte administrateur : admin@local.test / admin1234</p>
  </section>;
}
