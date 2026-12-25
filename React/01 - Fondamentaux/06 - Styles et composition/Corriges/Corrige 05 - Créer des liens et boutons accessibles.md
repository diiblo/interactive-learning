# Corrigé 05 — Créer des liens et boutons accessibles

**Chapitre 06 · Correspond au [[01 - Fondamentaux/06 - Styles et composition/TP/TP 05 - Créer des liens et boutons accessibles|TP 05]]**

## Solution de référence

```jsx
/* src/App.css */
a:focus-visible { outline: 3px solid #2456a6; outline-offset: 4px; }

/* src/components/ContactLink.jsx */
export default function ContactLink({ email, label = 'Me contacter' }) {
  return <a href={`mailto:${email}`}>{label}</a>;
}

/* src/App.jsx */
import './App.css';
import ContactLink from './components/ContactLink.jsx';
export default function App() {
  return <><nav aria-label="Navigation principale"><a href="#projets">Mes projets</a></nav>
    <main><h1>ReactLab</h1><section id="projets"><h2>Mes projets</h2><p>Portfolio</p></section>
    <ContactLink email="alex@example.com" /></main></>;
}
```

## Pourquoi cela fonctionne

Les liens natifs sont utilisables au clavier et annoncés comme liens par les technologies d’assistance. `:focus-visible` offre un repère visuel sans détourner la sémantique.

## Comment vérifier

- [ ] Le lien interne va vers la section Projets.
- [ ] Le mailto utilise l’adresse fournie.
- [ ] Le focus reste clairement visible au clavier.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
