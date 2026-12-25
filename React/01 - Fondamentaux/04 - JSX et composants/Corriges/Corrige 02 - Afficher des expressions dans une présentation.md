# Corrigé 02 — Afficher des expressions dans une présentation

**Chapitre 04 · Correspond au [[01 - Fondamentaux/04 - JSX et composants/TP/TP 02 - Afficher des expressions dans une présentation|TP 02]]**

## Solution de référence

```jsx
const profil = { prenom: 'Alex', anneeDebut: 2024, metier: 'Développeur frontend' };
const anneeCourante = 2026;

function Presentation() {
  return (
    <section>
      <h2>{profil.prenom}</h2>
      <p>{profil.metier}</p>
      <p>Expérience : {anneeCourante - profil.anneeDebut} ans</p>
      <p>{`${profil.prenom} apprend React.`}</p>
    </section>
  );
}

export default function App() { return <main><Presentation /></main>; }
```

## Pourquoi cela fonctionne

Dans JSX, `{}` évalue une expression JavaScript. L’objet n’est pas affiché directement ; on affiche ses propriétés, et le calcul est effectué au rendu.

## Comment vérifier

- [ ] Les trois champs du profil sont utilisés.
- [ ] L’expérience affichée vaut 2 ans.
- [ ] Aucune concaténation d’objet brut ni modification du profil.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
