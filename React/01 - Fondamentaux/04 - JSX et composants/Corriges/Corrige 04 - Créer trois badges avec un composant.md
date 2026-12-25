# Corrigé 04 — Créer trois badges avec un composant

**Chapitre 04 · Correspond au [[01 - Fondamentaux/04 - JSX et composants/TP/TP 04 - Créer trois badges avec un composant|TP 04]]**

## Solution de référence

```jsx
// src/components/SkillBadge.jsx
export default function SkillBadge() {
  return <li className="skill-badge">JavaScript</li>;
}

// src/App.jsx
import SkillBadge from './components/SkillBadge.jsx';

export default function App() {
  return (
    <main><h1>Compétences</h1>
      <ul><SkillBadge /><SkillBadge /><SkillBadge /></ul>
    </main>
  );
}
```

## Pourquoi cela fonctionne

La réutilisation évite la duplication du balisage. La répétition de « JavaScript » est volontaire : le chapitre 05 rendra le composant paramétrable.

## Comment vérifier

- [ ] Il n’existe qu’une seule définition du balisage du badge.
- [ ] Trois éléments de liste s’affichent.
- [ ] Le composant est importé après extraction.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
