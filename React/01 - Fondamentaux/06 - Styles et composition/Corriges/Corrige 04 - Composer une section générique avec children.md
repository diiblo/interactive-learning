# Corrigé 04 — Composer une section générique avec children

**Chapitre 06 · Correspond au [[01 - Fondamentaux/06 - Styles et composition/TP/TP 04 - Composer une section générique avec children|TP 04]]**

## Solution de référence

```jsx
// src/components/Section.jsx
export default function Section({ titre, id, children }) {
  return <section aria-labelledby={id}>
    <h2 id={id}>{titre}</h2>
    <div>{children}</div>
  </section>;
}

// src/App.jsx
import Section from './components/Section.jsx';
export default function App() {
  return <main><h1>ReactLab</h1>
    <Section id="a-propos" titre="À propos"><p>J’apprends React.</p></Section>
    <Section id="competences" titre="Compétences">
      <ul><li>HTML</li><li>CSS</li><li>React</li></ul>
    </Section>
  </main>;
}
```

## Pourquoi cela fonctionne

`children` autorise une enveloppe visuelle générique. Les ids distincts rendent le `aria-labelledby` correct pour chaque section.

## Comment vérifier

- [ ] La même fonction Section rend deux contenus différents.
- [ ] Chaque section possède un libellé relié à son titre.
- [ ] Les contenus enfants restent lisibles dans App.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
