import './App.css';
import ProfileCard from './ProfileCard.jsx';

const profil = {
  prenom: 'Alex',
  metier: 'Développeur frontend',
  bio: 'Je crée des interfaces simples et accessibles.',
  email: 'alex@example.com',
};

const competences = [
  { id: 1, nom: 'HTML' },
  { id: 2, nom: 'CSS' },
  { id: 3, nom: 'JavaScript' },
];

export default function App() {
  return (
    <div className="site">
      <header className="site-header"><strong>ReactLab</strong></header>
      <main>
        <h1>Mon portfolio</h1>
        <ProfileCard profil={profil} />
        <section className="card" aria-labelledby="competences-titre">
          <h2 id="competences-titre">Mes compétences</h2>
          <ul className="skills">
            {competences.map((c) => <li key={c.id}>{c.nom}</li>)}
          </ul>
        </section>
        <p><a href={`mailto:${profil.email}`}>Contacter {profil.prenom}</a></p>
      </main>
      <footer className="site-footer">Construit avec React et Vite</footer>
    </div>
  );
}
