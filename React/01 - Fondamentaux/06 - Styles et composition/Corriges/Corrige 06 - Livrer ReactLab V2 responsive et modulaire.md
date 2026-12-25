# Corrigé 06 — Livrer ReactLab V2 responsive et modulaire

**Chapitre 06 · Correspond au [[01 - Fondamentaux/06 - Styles et composition/TP/TP 06 - Livrer ReactLab V2 responsive et modulaire|TP 06]]**

## Solution de référence

```jsx
// src/App.jsx — solution intégrée (voir les autres fichiers du laboratoire)
import './App.css';
import { profil, competences, projets } from './data/portfolio.js';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import Section from './components/Section.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import SkillBadge from './components/SkillBadge.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';

export default function App() {
  return <div className="site">
    <SiteHeader />
    <main className="container" id="contenu">
      <h1>Portfolio ReactLab</h1>
      <Section id="presentation" titre="À propos">
        <ProfileCard profil={profil} />
      </Section>
      <Section id="competences" titre="Compétences">
        <ul className="skills">{competences.map((c) => <SkillBadge key={c.id} nom={c.nom} />)}</ul>
      </Section>
      <Section id="projets" titre="Mes projets">
        <ProjectGallery projets={projets} />
      </Section>
      <Section id="contact" titre="Contact">
        <p><a href={`mailto:${profil.email}`}>Écrire à {profil.prenom}</a></p>
      </Section>
    </main>
    <SiteFooter />
  </div>;
}
```

## Pourquoi cela fonctionne

Cette solution montre l’assemblage dans App ; les définitions complètes de ProfileCard, Section, Gallery, du thème et des données sont présentes dans `Ressources/Code/ReactLab-Lot02`. L’état vide est géré dans ProjectGallery. Le résultat est volontairement statique et prêt pour les interactions du lot 03.

## Comment vérifier

- [ ] `npm run build` réussit dans un projet Vite React.
- [ ] Le brouillon n’apparaît pas dans la galerie publique ; l’état vide existe.
- [ ] Tous les éléments du tableau ont une key stable.
- [ ] Aucun débordement horizontal à 375 px.
- [ ] Liens internes et `mailto:` fonctionnent.
- [ ] Navigation au clavier et titres structurés.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]

**Solution complète exécutable :** `Ressources/Code/ReactLab-Lot02`. Reproduis son `App.jsx` et ses composants dans un projet Vite React.
