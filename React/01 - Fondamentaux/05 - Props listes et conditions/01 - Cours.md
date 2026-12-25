# Chapitre 05 — Props, listes et rendu conditionnel

**But :** représenter plusieurs données avec un même composant et afficher ce qui convient selon leur contenu.

## 1. Les props : données fournies par le parent

Une **prop** est une valeur passée à un composant, comme un argument à une fonction. Le composant enfant **lit** ses props ; il ne les modifie pas.

```jsx
function CarteProjet({ titre, description }) {
  return (
    <article>
      <h3>{titre}</h3>
      <p>{description}</p>
    </article>
  );
}

export default function App() {
  return (
    <main>
      <CarteProjet titre="Portfolio" description="Mon site personnel" />
      <CarteProjet titre="Notes" description="Prise de notes" />
    </main>
  );
}
```

Les accolades dans la signature (`{ titre, description }`) réalisent une **déstructuration**. Tu peux aussi recevoir `props` puis lire `props.titre`. Les valeurs numériques, booléennes, tableaux et objets se passent avec des accolades : `niveau={2}`, `actif={true}`.

## 2. Propriétés facultatives et valeurs par défaut

```jsx
function Etiquette({ texte, variante = 'normale' }) {
  return <span className={`etiquette etiquette--${variante}`}>{texte}</span>;
}
```

Si `variante` est omise ou `undefined`, la valeur par défaut s'applique. Le `null` explicite n'active pas la valeur par défaut. Évite de dupliquer des constantes dans plusieurs composants ; place les données au niveau du parent qui les possède.

## 3. Un composant pour toute une liste

`map()` transforme chaque élément en élément React. Chaque enfant direct issu d'une liste doit avoir une **clé stable et unique parmi ses voisins** :

```jsx
const outils = [
  { id: 'react', libelle: 'React' },
  { id: 'vite', libelle: 'Vite' },
];

function ListeOutils() {
  return (
    <ul>
      {outils.map((outil) => (
        <li key={outil.id}>{outil.libelle}</li>
      ))}
    </ul>
  );
}
```

La clé se place au plus haut élément retourné par le `map` ; React s'en sert pour suivre les éléments. N'utilise pas `Math.random()` ni l'indice de tableau lorsque les éléments peuvent être réordonnés ou supprimés.

**Attention :** `key` est utilisée par React et n'est **pas transmise** comme une prop. Si l'enfant a besoin de l'identifiant, passe `id={outil.id}` séparément.

## 4. Afficher selon une condition

### Retour anticipé

```jsx
function Message({ utilisateur }) {
  if (!utilisateur) return <p>Bienvenue, visiteur.</p>;
  return <p>Bonjour {utilisateur.prenom} !</p>;
}
```

### Opérateur ternaire : une branche ou l'autre

```jsx
<span>{termine ? 'Terminé' : 'En cours'}</span>
```

### ET logique : afficher seulement si vrai

```jsx
{estNouveau && <strong>Nouveau</strong>}
```

`0 && <p>…</p>` affiche `0`, ce qui est souvent indésirable. Préfère `nombre > 0 && …`. Pour une liste vide, `items.length === 0 ? <p>Aucun résultat</p> : <ul>…</ul>` est explicite.

## 5. Préparer les données avant le JSX

Le rendu devient plus lisible si tu calcules d'abord les valeurs :

```jsx
function Projets({ projets, seulementPublies = false }) {
  const visibles = seulementPublies
    ? projets.filter((projet) => projet.publie)
    : projets;

  if (visibles.length === 0) return <p>Aucun projet.</p>;

  return (
    <ul>
      {visibles.map((projet) => <li key={projet.id}>{projet.titre}</li>)}
    </ul>
  );
}
```

`filter()` et `map()` créent de nouveaux tableaux, sans muter l'entrée. C'est important pour les composants React. Nous traiterons le changement interactif des filtres au chapitre 07 ; ici, le filtrage dépend d'une prop fixe.

## 6. L'attribut `children` : aperçu

Avec `<Cadre><p>Contenu</p></Cadre>`, le contenu intérieur est fourni dans `children`. Le chapitre 06 l'utilisera pour construire des enveloppes visuelles. Une prop `children` se traite comme les autres : elle est en lecture seule.

## 7. Vérifier avant de considérer le chapitre acquis

- Je sais distinguer les données dans le parent des propriétés de présentation dans l'enfant.
- Je passe une chaîne, un booléen et un tableau à un composant.
- Je sais expliquer pourquoi `key={index}` peut devenir problématique.
- Je gère trois cas : liste remplie, liste vide et donnée manquante.
- Je n'essaie jamais de modifier `props` directement.

**Sources :** [Passer des props](https://react.dev/learn/passing-props-to-a-component) · [Afficher des listes](https://react.dev/learn/rendering-lists) · [Rendu conditionnel](https://react.dev/learn/conditional-rendering).
