import styles from './ProjectCard.module.css';

export default function ProjectCard({ titre, description, categorie, niveau }) {
  const niveauLisible = niveau === 'avance' ? 'Avancé' : 'Débutant';
  return (
    <article className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.category}>{categorie}</span>
        <span className={styles.level}>{niveauLisible}</span>
      </div>
      <h3 className={styles.title}>{titre}</h3>
      <p className={styles.description}>{description}</p>
    </article>
  );
}
