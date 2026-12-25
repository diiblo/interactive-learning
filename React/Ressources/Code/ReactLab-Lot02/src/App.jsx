import './App.css';
import { profil, competences, projets } from './data/portfolio.js';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import Section from './components/Section.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import SkillBadge from './components/SkillBadge.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';

export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <SiteHeader />
      <main id="contenu" className="container main-content">
        <div className="hero">
          <p className="eyebrow">Portfolio · Learning by Doing</p>
          <h1>Bonjour, moi c'est {profil.prenom}.</h1>
          <p>Bienvenue dans ReactLab : je découvre React en construisant.</p>
        </div>
        <Section id="presentation" titre="À propos de moi">
          <ProfileCard profil={profil} />
        </Section>
        <Section id="competences" titre="Mes compétences">
          <ul className="skills">
            {competences.map((c) => <SkillBadge key={c.id} nom={c.nom} />)}
          </ul>
        </Section>
        <Section id="projets" titre="Projets" description="Une sélection de réalisations publiées.">
          <ProjectGallery projets={projets} />
        </Section>
        <Section id="contact" titre="Me contacter">
          <p>Tu as une question sur mon parcours ?</p>
          <a className="contact-link" href={`mailto:${profil.email}`}>Écrire à {profil.prenom}</a>
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
}
