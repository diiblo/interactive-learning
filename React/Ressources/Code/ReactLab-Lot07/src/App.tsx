import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import { ProtectedRoute, AdminRoute } from './auth/ProtectedRoute';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
export default function App(){return <BrowserRouter><AuthProvider><Routes>
  <Route element={<Layout/>}>
    <Route index element={<section className="card"><h1>Atelier ReactLab V7</h1><p>Explore les sessions, autorisations côté API et indicateurs.</p></section>}/>
    <Route path="connexion" element={<LoginPage/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route path="tableau-de-bord" element={<DashboardPage/>}/>
      <Route element={<AdminRoute/>}><Route path="administration" element={<AdminPage/>}/></Route>
    </Route>
    <Route path="interdit" element={<section className="card"><h1>Accès interdit</h1><p>Ton compte ne possède pas ce rôle.</p></section>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Route>
</Routes></AuthProvider></BrowserRouter>;}
