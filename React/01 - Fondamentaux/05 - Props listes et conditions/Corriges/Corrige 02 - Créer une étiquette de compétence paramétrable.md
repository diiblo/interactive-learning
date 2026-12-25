# Corrigé 02 — Créer une étiquette de compétence paramétrable

**Chapitre 05 · Correspond au [[01 - Fondamentaux/05 - Props listes et conditions/TP/TP 02 - Créer une étiquette de compétence paramétrable|TP 02]]**

## Solution de référence

```jsx
function SkillBadge({ nom, niveau = 1 }) {
  return <li>{nom} — niveau {niveau}</li>;
}
export default function App() {
  return <ul>
    <SkillBadge nom="React" niveau={2} />
    <SkillBadge nom="CSS" niveau={3} />
    <SkillBadge nom="Vite" />
  </ul>;
}
```

## Pourquoi cela fonctionne

`"2"` est une chaîne, `{2}` un nombre. Cette différence compte lorsqu’un composant fait des calculs. Les props sont lues, jamais changées.

## Comment vérifier

- [ ] Les trois libellés attendus apparaissent.
- [ ] Les niveaux sont des nombres fournis avec accolades.
- [ ] La valeur par défaut est testée.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
