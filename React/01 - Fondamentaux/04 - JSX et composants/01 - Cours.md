# Chapitre 04 — Comprendre JSX et les composants

**But :** savoir lire, corriger et écrire des composants React sans confondre JSX, HTML et JavaScript.

## 1. D'où vient l'interface ?

Dans React, l'interface est produite par des **composants** : généralement des fonctions JavaScript qui retournent une description de ce qu'il faut afficher. React utilise cette description pour mettre à jour l'affichage. Le navigateur ne comprend pas directement JSX ; Vite le transforme pendant le développement et le build.

Un composant n'est **pas** une chaîne HTML. Il renvoie des éléments React. Les noms de composants commencent par une majuscule pour les distinguer des balises natives (`<main>`, `<p>`, `<section>`).

```jsx
function Bienvenue() {
  return <h1>Bienvenue sur ReactLab</h1>;
}

export default function App() {
  return <main><Bienvenue /></main>;
}
```

**À retenir :** `<Bienvenue />` appelle un composant ; `<bienvenue />` serait traité comme une balise native inconnue.

## 2. Les règles indispensables du JSX

1. **Une seule racine** par `return`. Pour grouper sans élément DOM supplémentaire, utiliser un fragment `<>…</>`.
2. **Toutes les balises sont fermées**, y compris `<img />` et `<input />`.
3. **`className`** remplace `class` pour attribuer une classe CSS ; **`htmlFor`** remplace `for` sur un label.
4. La plupart des attributs DOM suivent **camelCase**, par exemple `tabIndex`.
5. Les commentaires à l'intérieur du JSX se notent `{/* commentaire */}`.

```jsx
function Intro() {
  return (
    <>
      <h2 className="titre">Présentation</h2>
      <label htmlFor="email">Contact</label>
      <input id="email" type="email" />
    </>
  );
}
```

**Erreur fréquente :** `return` suivi d'un saut de ligne *avant* le JSX peut déclencher l'insertion automatique d'un point-virgule. Mets `return (` sur la même ligne.

## 3. Insérer des expressions JavaScript avec `{ }`

Le contenu entre accolades est **une expression**, pas une instruction. Variables, calculs, appels purs et propriétés d'objet y sont autorisés :

```jsx
const projet = { nom: 'Portfolio', semaines: 3 };

function Resume() {
  return (
    <article>
      <h2>{projet.nom}</h2>
      <p>Durée : {projet.semaines * 7} jours</p>
      <p>{`Projet : ${projet.nom}`}</p>
    </article>
  );
}
```

Un objet brut `{projet}` ne peut pas être affiché directement comme enfant ; il faut choisir des champs. Une instruction comme `if (...) { ... }` ne s'écrit pas directement dans une expression JSX. Les conditions détaillées arrivent au chapitre 05.

**Sécurité :** une chaîne insérée avec `{texte}` est échappée par React. N'utilise pas `dangerouslySetInnerHTML` pour afficher une saisie ou un texte externe.

## 4. Créer et utiliser des fichiers de composants

Un composant peut vivre dans `src/components/EnTete.jsx` :

```jsx
// src/components/EnTete.jsx
export default function EnTete() {
  return <header><strong>ReactLab</strong></header>;
}
```

Dans `App.jsx` :

```jsx
import EnTete from './components/EnTete.jsx';

export default function App() {
  return <><EnTete /><main><h1>Bienvenue</h1></main></>;
}
```

`export default` permet d'importer le composant avec le nom voulu ; un `export` nommé exige le même nom (ou un alias). Dans un dossier `components`, range les éléments réutilisables ; garde `App.jsx` pour assembler la page.

## 5. Composer plutôt que dupliquer

Quand l'interface contient un en-tête, une introduction, une liste et un pied de page, évite un unique `App.jsx` géant. Découpe selon les **responsabilités** :

```text
src/
  App.jsx
  components/
    SiteHeader.jsx
    Introduction.jsx
    SiteFooter.jsx
```

Un composant doit rester **prévisible** : même entrée, même résultat visuel, sans modifier les variables en dehors de la fonction pendant le rendu. Il ne faut pas démarrer un `fetch`, déclencher une alerte ou modifier le DOM dans le corps d'un composant : nous verrons les événements et les effets plus tard.

## 6. Contrôler les erreurs courantes

| Symptôme | Cause probable | Correction |
|---|---|---|
| `Adjacent JSX elements must be wrapped` | Deux racines | Ajouter `<></>` ou une balise parente |
| `Unexpected token` près de `img` | `<img>` non fermé | Écrire `<img ... />` |
| Le composant ne s'affiche pas | Import, export ou majuscule | Comparer nom du fichier, export et import |
| `Objects are not valid as a React child` | Objet affiché directement | Afficher `objet.propriete` |
| Classe CSS absente | `class` au lieu de `className` | Utiliser `className` |

## 7. Mise en pratique avec ReactLab

Reprends le projet du chapitre 03. Garde ses données dans `App.jsx` pour l'instant. Crée de petits composants qui ont chacun une mission précise. Le chapitre 05 introduira **les props**, afin de transmettre des données à des composants réutilisables ; tu n'as pas besoin de les anticiper ici.

### À retenir

- JSX décrit l'interface, il n'est pas interprété tel quel par le navigateur.
- Les accolades affichent le résultat d'une expression JavaScript.
- Un composant commence par une majuscule et renvoie du JSX.
- L'assemblage de composants est plus facile à maintenir qu'une longue fonction.

**Sources :** [Écrire du JSX](https://react.dev/learn/writing-markup-with-jsx) · [Votre premier composant](https://react.dev/learn/your-first-component) · [Importer/exporter des composants](https://react.dev/learn/importing-and-exporting-components).
