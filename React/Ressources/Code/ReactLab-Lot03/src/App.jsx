import { useState } from 'react';
import './App.css';
import { profil, competences, projets as projetsInitiaux } from './data/portfolio.js';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import Section from './components/Section.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import SkillBadge from './components/SkillBadge.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';
import ProjectToolbar from './components/ProjectToolbar.jsx';
import ProjectForm from './components/ProjectForm.jsx';

export default function App() {
  const [projets, setProjets] = useState(projetsInitiaux);
  const [recherche, setRecherche] = useState('');
  const [categorie, setCategorie] = useState('toutes');
  const [favorisSeulement, setFavorisSeulement] = useState(false);
  const categories = [...new Set(projets.map(p => p.categorie))].sort();
  const visibles = projets.filter(p =>
    p.publie &&
    (categorie === 'toutes' || p.categorie === categorie) &&
    (!favorisSeulement || p.favori) &&
    p.titre.toLocaleLowerCase('fr').includes(recherche.trim().toLocaleLowerCase('fr'))
  );
  const favoris = projets.filter(p => p.favori).length;
  function basculerFavori(id) { setProjets(l => l.map(p => p.id === id ? { ...p, favori: !p.favori } : p)); }
  function supprimer(id) { setProjets(l => l.filter(p => p.id !== id)); }
  function ajouter(projet) { setProjets(l => [...l, projet]); }
  return <div className="site">
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <SiteHeader />
    <main id="contenu" className="container main-content">
      <div className="hero"><p className="eyebrow">Portfolio · Learning by Doing</p>
        <h1>Bonjour, moi c'est {profil.prenom}.</h1>
        <p>ReactLab V3 : mes projets deviennent interactifs.</p></div>
      <Section id="presentation" titre="À propos de moi"><ProfileCard profil={profil} /></Section>
      <Section id="competences" titre="Mes compétences"><ul className="skills">{competences.map(c => <SkillBadge key={c.id} nom={c.nom} />)}</ul></Section>
      <Section id="projets" titre="Mes projets" description={`${projets.length} projet(s) au total · ${favoris} favori(s)`}>
        <ProjectToolbar recherche={recherche} onRechercheChange={setRecherche} categorie={categorie} onCategorieChange={setCategorie}
          favorisSeulement={favorisSeulement} onFavorisChange={setFavorisSeulement} categories={categories} />
        <p className="result-count" role="status">{visibles.length} résultat(s) visible(s)</p>
        <ProjectGallery projets={visibles} onBasculerFavori={basculerFavori} onSupprimer={supprimer} />
      </Section>
      <Section id="nouveau" titre="Ajouter un projet" description="Les projets sont gardés uniquement pendant cette session."><ProjectForm onAjouter={ajouter} /></Section>
      <Section id="contact" titre="Me contacter"><p>Tu as une question sur mon parcours ?</p><a className="contact-link" href={`mailto:${profil.email}`}>Écrire à {profil.prenom}</a></Section>
    </main><SiteFooter />
  </div>;
}
