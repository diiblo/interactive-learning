export default function ProfileCard({ profil }) {
  return (
    <section className="card" aria-labelledby="profil-titre">
      <h2 id="profil-titre">{profil.prenom}</h2>
      <p><strong>{profil.metier}</strong></p>
      <p>{profil.bio}</p>
    </section>
  );
}
