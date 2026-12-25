# Corrigé 03 — Extraire un en-tête et un pied de page

**Chapitre 04 · Correspond au [[01 - Fondamentaux/04 - JSX et composants/TP/TP 03 - Extraire un en-tête et un pied de page|TP 03]]**

## Solution de référence

```jsx
// src/components/SiteHeader.jsx
export default function SiteHeader() {
  return <header><strong>ReactLab</strong></header>;
}

// src/components/SiteFooter.jsx
export default function SiteFooter() {
  return <footer>Réalisé avec React</footer>;
}

// src/App.jsx
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export default function App() {
  return <><SiteHeader /><main><h1>Portfolio</h1></main><SiteFooter /></>;
}
```

## Pourquoi cela fonctionne

Chaque composant gère une zone cohérente. `App` sert de point de composition ; le fragment maintient une racine JSX sans rajouter de `<div>`.

## Comment vérifier

- [ ] Deux fichiers `.jsx` distincts existent.
- [ ] Les deux importations sont valides et le navigateur affiche trois zones.
- [ ] Chaque fonction commence par une majuscule.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
