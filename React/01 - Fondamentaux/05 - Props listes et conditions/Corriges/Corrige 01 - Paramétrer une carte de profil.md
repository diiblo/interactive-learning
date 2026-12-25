# Corrigé 01 — Paramétrer une carte de profil

**Chapitre 05 · Correspond au [[01 - Fondamentaux/05 - Props listes et conditions/TP/TP 01 - Paramétrer une carte de profil|TP 01]]**

## Solution de référence

```jsx
function ProfileCard({ prenom, metier, ville = 'Non renseignée' }) {
  return <article><h2>{prenom}</h2><p>{metier}</p><p>{ville}</p></article>;
}

export default function App() {
  return <main><ProfileCard prenom="Alex" metier="Frontend" ville="Paris" />
    <ProfileCard prenom="Sam" metier="Designer" ville="Lyon" />
    <ProfileCard prenom="Lou" metier="Développeuse" />
  </main>;
}
```

## Pourquoi cela fonctionne

Le parent contrôle les valeurs affichées ; l’enfant n’a pas besoin de connaître les trois personnes. La valeur par défaut ne s’applique qu’à une prop absente ou `undefined`.

## Comment vérifier

- [ ] Deux cartes différentes s’affichent.
- [ ] Une ville manquante déclenche le texte par défaut.
- [ ] Le composant ne modifie aucune prop.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/05 - Props listes et conditions/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
