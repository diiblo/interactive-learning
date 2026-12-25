export default function Section({ id, titre, children, description }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-titre`}>
      <div className="section-heading">
        <h2 id={`${id}-titre`}>{titre}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </section>
  );
}
