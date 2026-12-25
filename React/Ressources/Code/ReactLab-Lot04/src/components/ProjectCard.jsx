import styles from './ProjectCard.module.css';

export default function ProjectCard({ projet, onBasculerFavori, onSupprimer }) {
  const niveauLisible = projet.niveau === 'avance' ? 'Avancé' : 'Débutant';
  return <article className={styles.card}>
    <div className={styles.meta}><span className={styles.category}>{projet.categorie}</span>
      <span className={styles.level}>{niveauLisible}</span></div>
    <h3 className={styles.title}>{projet.titre}</h3>
    <p className={styles.description}>{projet.description}</p>
    <div className="card-actions">
      <button type="button" aria-pressed={Boolean(projet.favori)} onClick={() => onBasculerFavori(projet.id)}>
        {projet.favori ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}
      </button>
      <button type="button" className="button-danger" onClick={() => onSupprimer(projet.id)} aria-label={`Supprimer ${projet.titre}`}>Supprimer</button>
    </div>
  </article>;
}
