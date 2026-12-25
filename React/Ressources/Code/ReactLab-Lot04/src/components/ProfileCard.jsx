export default function ProfileCard({ profil }) {
  return <article className="profile-card">
    <div className="avatar" aria-hidden="true">{profil.prenom.slice(0, 1)}</div>
    <div>
      <h3>{profil.prenom}</h3>
      <p className="profile-job">{profil.metier} · {profil.ville}</p>
      <p>{profil.bio}</p>
    </div>
  </article>;
}
