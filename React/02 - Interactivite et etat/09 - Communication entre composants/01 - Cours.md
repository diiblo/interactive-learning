# Chapitre 09 — Communication et partage d'état entre composants

**Objectif :** faire collaborer un champ de recherche, une liste de projets et un compteur sans dupliquer leur état.

## 1. Des composants, mais un seul propriétaire par état

Un `SearchBar` doit modifier la liste affichée par `ProjectGallery`. Si chaque composant gère sa propre valeur sans coordination, les deux vues divergeront. La solution la plus simple est de **remonter l'état dans leur plus proche parent commun** (lifting state up).

```text
App
├── ProjectToolbar      reçoit filtre et onFiltreChange
├── ProjectGallery      reçoit projetsVisibles
└── ProjectForm         reçoit onAjouterProjet
```

Les données passent **du parent à l'enfant** par les props. Les actions remontent **de l'enfant au parent** par une prop contenant une fonction (callback).

## 2. Exemple minimal : saisir en bas, afficher en haut

```jsx
import { useState } from 'react';

function Recherche({ valeur, onChanger }) {
  return <label>Rechercher
    <input value={valeur} onChange={e => onChanger(e.target.value)} />
  </label>;
}
function Resultat({ texte }) {
  return <p>Recherche courante : {texte || 'aucune'}</p>;
}
export default function App() {
  const [recherche, setRecherche] = useState('');
  return <>
    <Recherche valeur={recherche} onChanger={setRecherche} />
    <Resultat texte={recherche} />
  </>;
}
```

Le composant `Recherche` ne possède pas l'état. Il affiche une prop et **signale l'intention de changement** à son parent. Une prop de fonction se nomme souvent `onChange`, `onAjouter`, `onSupprimer`, etc.

## 3. Données dérivées : ne pas tout mettre dans `useState`

```jsx
const [recherche, setRecherche] = useState('');
const [projets, setProjets] = useState(projetsInitiaux);
const visibles = projets.filter(p =>
  p.titre.toLocaleLowerCase('fr').includes(recherche.trim().toLocaleLowerCase('fr'))
);
const total = visibles.length;
```

`visibles` et `total` sont calculés à partir de deux sources existantes : inutile d'en faire un nouvel état à synchroniser. Un état dérivé mal synchronisé devient rapidement une source de bugs. Pour une liste aussi petite, un simple `.filter` suffit ; l'optimisation viendra au chapitre 27.

## 4. Passer une action et l'ID de la bonne ligne

```jsx
function LigneProjet({ projet, onSupprimer }) {
  return <li>
    {projet.titre}
    <button type="button" onClick={() => onSupprimer(projet.id)}>
      Supprimer
    </button>
  </li>;
}
```

L'enfant ne sait pas **comment** supprimer les données ; il connaît seulement la fonction publique du parent. L'ID identifie de manière stable l'élément concerné. Ce découplage permet de tester et de réutiliser le composant plus facilement.

## 5. Une seule source de vérité : favoris et filtres

Dans ReactLab V3, `App` possède `projets`, `recherche`, `categorie` et `favorisSeulement`. `ProjectToolbar` affiche les critères. `ProjectGallery` reçoit le tableau déjà filtré. `ProjectForm` renvoie un projet validé à `App`, qui ajoute la donnée dans `setProjets`.

Pour basculer un favori :

```jsx
function basculerFavori(id) {
  setProjets(liste => liste.map(p =>
    p.id === id ? { ...p, favori: !p.favori } : p
  ));
}
```

Aucun enfant ne modifie `projets` directement. Aucun `useEffect` n'est nécessaire pour recalculer la galerie. L'objectif est d'obtenir un **flux de données explicite**.

## 6. État local, état partagé, état global : que choisir ?

- Un bouton « afficher le détail » utilisé par une seule carte : **état local** dans la carte.
- Un filtre partagé entre une barre de recherche et une galerie : **état dans le parent**.
- Des préférences utilisées par des dizaines de composants éloignés : Context ou une solution d'état global, à découvrir au chapitre 11.

Ne remonte pas systématiquement **tous** les états dans `App`. Remonte uniquement ceux qui doivent être partagés. Les formulaires peuvent conserver leur saisie locale, puis envoyer une donnée validée au parent sur `onSubmit`.

## 7. Pièges fréquents

- Modifier une prop dans l'enfant : les props sont en lecture seule.
- Appeler `onAjouter(projet)` pendant le rendu au lieu d'attendre un événement.
- Dupliquer une liste filtrée dans l'état alors qu'elle peut être calculée.
- Utiliser `index` comme clé alors qu'un `id` existe : les suppressions peuvent faire réutiliser les mauvais éléments.
- Ajouter un élément avec le même ID : choisir des identifiants stables, par exemple `crypto.randomUUID()` dans un navigateur moderne.

**Sources :** [React — Sharing State Between Components](https://react.dev/learn/sharing-state-between-components), [React — Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure), [React — Thinking in React](https://react.dev/learn/thinking-in-react).
