import ProjectCard from './ProjectCard.jsx';

export default function ProjectGallery({ projets, onBasculerFavori, onSupprimer }) {
  if (!projets.length) return <p className="empty-state" role="status">Aucun projet ne correspond aux filtres.</p>;
  return <div className="gallery">
    {projets.map(projet => <ProjectCard key={projet.id} projet={projet} onBasculerFavori={onBasculerFavori} onSupprimer={onSupprimer} />)}
  </div>;
}
