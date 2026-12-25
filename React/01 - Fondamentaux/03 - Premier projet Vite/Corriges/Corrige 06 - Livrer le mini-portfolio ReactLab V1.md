# Corrigé du TP 06 — Livrer le mini-portfolio ReactLab V1

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/03 - Premier projet Vite/TP/TP 06 - Livrer le mini-portfolio ReactLab V1|retour à l’énoncé]].

## Solution de référence

**`src/ProfileCard.jsx`**

```jsx
export default function ProfileCard({ profil }) {
  return (
    <section className="card" aria-labelledby="profil-titre">
      <h2 id="profil-titre">{profil.prenom}</h2>
      <p><strong>{profil.metier}</strong></p>
      <p>{profil.bio}</p>
    </section>
  );
}
```

**`src/App.jsx`**

```jsx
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
```

**`src/App.css`**

```css
.site { max-width: 860px; margin: 0 auto; padding: 1rem; }
.site-header, .site-footer { padding: 1rem 0; }
.site main { padding: 1.5rem 0; }
.card { padding: 1.5rem; margin: 1rem 0; border: 1px solid #cbd5e1;
  border-radius: 14px; background: #fff; }
.skills { display: flex; flex-wrap: wrap; gap: .6rem; padding: 0; list-style: none; }
.skills li { background: #e9f0ff; border-radius: 20px; padding: .4rem .8rem; }
a { color: #1645a5; }
```

**`src/index.css`**

```css
* { box-sizing: border-box; }
body { margin: 0; color: #172033; font-family: system-ui, sans-serif; background: #f6f8fc; }
```

**`src/main.jsx`** : conserve celui du squelette Vite (`createRoot` / import de `App`). Lance `npm run build` depuis `react-lab`.

## Pourquoi cette solution ?

On sépare l’affichage d’un profil de la composition générale. Une seule variable contient l’adresse email, utilisée par le lien. Les propriétés des cartes sont lisibles et testables.

## Test et variante

Recette finale : (1) nom, métier et bio visibles ; (2) trois compétences ; (3) lien email ; (4) écran 360 px ; (5) modification du prénom répercutée ; (6) `npm run build` sans erreur.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
