# Chapitre 06 — Styles et composition d'interfaces réutilisables

**But :** transformer les composants du portfolio en une interface harmonieuse, lisible et accessible, sur mobile comme sur ordinateur.

## 1. Distinguer structure et apparence

React décrit les éléments de l'interface ; CSS définit leur présentation. Dans un projet Vite, `import './App.css'` importe des styles globaux. Une feuille CSS globale convient pour la typographie, les couleurs, la grille générale, mais les composants nombreux peuvent provoquer des conflits de classes.

```jsx
import './App.css';

export default function App() {
  return <main className="page"><h1>ReactLab</h1></main>;
}
```

```css
.page { max-width: 70rem; margin-inline: auto; padding: 1.5rem; }
```

## 2. Les variables CSS rendent les styles cohérents

Centralise les constantes de couleur, d'espacement et de bordure :

```css
:root {
  --surface: #fff;
  --texte: #1f2937;
  --accent: #2563eb;
  --rayon: 1rem;
  --espace: 1rem;
}

.card {
  background: var(--surface);
  color: var(--texte);
  padding: var(--espace);
  border-radius: var(--rayon);
}
```

Cette approche évite la répétition sans imposer de bibliothèque CSS. Garde un contraste suffisant pour le texte et les éléments interactifs.

## 3. CSS Modules : isoler les classes d'un composant

Renomme une feuille `ProjectCard.module.css`, puis importe l'objet de classes :

```jsx
import styles from './ProjectCard.module.css';

export default function ProjectCard({ titre }) {
  return <article className={styles.card}><h3>{titre}</h3></article>;
}
```

```css
/* ProjectCard.module.css */
.card { border: 1px solid #d1d5db; padding: 1rem; border-radius: 0.75rem; }
```

Vite fournit le support des CSS Modules. Une classe `styles.card` est localisée au composant, mais **les variables CSS héritées** restent utiles pour partager un thème. Pour plusieurs classes : `className={`${styles.card} ${styles.featured}`}`.

## 4. Composition avec `children`

Une enveloppe visuelle ne doit pas connaître tous les cas métier qu'elle contient :

```jsx
function Section({ titre, children }) {
  return (
    <section className="section">
      <h2>{titre}</h2>
      <div className="section__contenu">{children}</div>
    </section>
  );
}

<Section titre="Projets">
  <p>Quelques réalisations.</p>
</Section>
```

`children` est le contenu JSX placé entre les deux balises du composant. Ce mécanisme évite les paramètres `texte1`, `texte2`, `image`, etc., dès que le contenu est varié.

## 5. Responsive : concevoir d'abord pour petit écran

Combine une largeur maximale, une grille adaptable et des unités relatives :

```css
.container { width: min(100% - 2rem, 72rem); margin-inline: auto; }
.cards { display: grid; grid-template-columns: 1fr; gap: 1rem; }

@media (min-width: 48rem) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
```

`minmax(0, 1fr)` évite certains débordements. Ne fixe pas arbitrairement une largeur de carte supérieure à celle d'un téléphone. Les grandes zones doivent pouvoir se replier.

## 6. Accessibilité et bonne sémantique

- Conserve **un seul `h1` principal** et une hiérarchie logique (`h2`, `h3`).
- Utilise des balises natives : `<main>`, `<nav>`, `<article>`, `<a href>`, `<button type="button">`.
- Un **lien** sert à naviguer ; un **bouton** exécute une action. Ne remplace pas un lien par un bouton sans raison.
- Donne un texte alternatif utile aux images informatives ; une image décorative reçoit `alt=""`.
- Préserve un indicateur de focus clavier visible avec `:focus-visible` ; ne supprime pas `outline` sans alternative.
- Respecte `prefers-reduced-motion` pour les animations non essentielles.

```css
a:focus-visible, button:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```

## 7. Maintenir une bibliothèque de petits composants

Une organisation simple et suffisante pour ReactLab V2 :

```text
src/
  App.jsx
  data/portfolio.js
  components/
    SiteHeader.jsx
    SiteFooter.jsx
    Section.jsx
    ProfileCard.jsx
    SkillBadge.jsx
    ProjectCard.jsx
    ProjectCard.module.css
  App.css
  index.css
```

Le composant `App` assemble et transmet des données ; les composants de présentation décrivent une partie de l'interface. N'ajoute pas une couche d'abstraction pour une simple balise utilisée une seule fois.

## 8. Évaluation du résultat

Vérifie l'affichage à environ **375 px** puis sur grand écran ; effectue la navigation au clavier avec Tab ; ouvre la console pour repérer les avertissements de clés et d'import ; exécute `npm run build`. Le laboratoire de référence se trouve dans `Ressources/Code/ReactLab-Lot02`.

**Sources :** [CSS avec Vite](https://vite.dev/guide/features#css) · [Composition avec children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children) · [Référence accessibilité WCAG](https://www.w3.org/WAI/WCAG22/quickref/).
