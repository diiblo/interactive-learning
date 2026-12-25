import ProjectCard from './ProjectCard.jsx';

export default function ProjectGallery({ projets }) {
  const projetsPublics = projets.filter((projet) => projet.publie);

  if (projetsPublics.length === 0) {
    return <p className="empty-state">Aucun projet publié.</p>;
  }

  return (
    <div className="gallery">
      {projetsPublics.map((projet) => (
        <ProjectCard
          key={projet.id}
          titre={projet.titre}
          description={projet.description}
          categorie={projet.categorie}
          niveau={projet.niveau}
        />
      ))}
    </div>
  );
}
