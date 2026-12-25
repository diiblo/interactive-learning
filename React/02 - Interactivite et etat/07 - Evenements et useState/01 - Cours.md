# Chapitre 07 — Événements et état local (`useState`)

**Objectif :** rendre une interface interactive, en comprenant ce qui déclenche un nouveau rendu React.

## 1. Une interface déclarative

Dans les chapitres 01–06, `ReactLab` affichait une liste fixe. À partir de maintenant, l'interface dépend d'une **valeur d'état** qui peut changer. React rappelle le composant pour calculer le nouvel affichage. On décrit **quoi afficher**, plutôt que de modifier `innerHTML` ou de chercher des éléments DOM à la main.

Un clic sur un bouton peut changer un texte, ouvrir un panneau, incrémenter un compteur ou filtrer une galerie. Ce sont des **événements**.

## 2. Brancher un gestionnaire d'événement

```jsx
function Bouton() {
  function handleClick() {
    console.log('Clic enregistré');
  }
  return <button type="button" onClick={handleClick}>Cliquer</button>;
}
```

**Attention :** `onClick={handleClick}` transmet une fonction ; `onClick={handleClick()}` l'exécute immédiatement pendant le rendu. Un argument se transmet avec une fonction fléchée : `onClick={() => supprimerProjet(id)}`. Les noms `handleClick` et `handleSubmit` sont des conventions, pas des mots réservés.

Pour un bouton qui n'envoie pas de formulaire, préférer `type="button"`. Cela évite les soumissions accidentelles lors de réutilisations.

## 3. Donner de la mémoire au composant avec `useState`

```jsx
import { useState } from 'react';

export default function Compteur() {
  const [nombre, setNombre] = useState(0);
  return (
    <section>
      <p>Valeur : {nombre}</p>
      <button type="button" onClick={() => setNombre(n => n + 1)}>+1</button>
    </section>
  );
}
```

`useState(0)` fournit **la valeur du rendu courant** et une **fonction de mise à jour**. `setNombre` demande un nouveau rendu ; il ne modifie pas instantanément `nombre` dans le gestionnaire en cours. Ne pas appeler `useState` dans une boucle, dans une condition ou dans un gestionnaire : les Hooks sont déclarés au niveau supérieur du composant.

### Valeur calculée ou fonction de mise à jour ?

```jsx
setNombre(nombre + 1); // utile si la nouvelle valeur vient d'une variable connue
setNombre(n => n + 1); // à privilégier quand le nouvel état dépend de l'ancien
```

Si trois mises à jour successives dépendent du résultat précédent, la forme fonctionnelle évite de réutiliser une ancienne valeur capturée par la fermeture JavaScript.

## 4. Booléens et affichage conditionnel

```jsx
function Details() {
  const [ouvert, setOuvert] = useState(false);
  return <>
    <button type="button" aria-expanded={ouvert}
      onClick={() => setOuvert(v => !v)}>
      {ouvert ? 'Masquer' : 'Afficher'} les détails
    </button>
    {ouvert && <p>Voici le détail du projet.</p>}
  </>;
}
```

Un booléen dans l'état suffit ; on ne stocke pas en plus le texte du bouton, puisqu'il se **déduit** de `ouvert`.

## 5. Modifier objets et tableaux sans mutation

Un état de type tableau/objet doit être remplacé par **une nouvelle valeur**. Modifier la valeur existante directement (par exemple `projets.push(...)` ou `profil.prenom = '...'`) ne suit pas le modèle React et peut provoquer des incohérences.

```jsx
setProjets(anciens => [...anciens, nouveauProjet]);
setProjets(anciens => anciens.filter(p => p.id !== id));
setProjets(anciens => anciens.map(p =>
  p.id === id ? { ...p, publie: !p.publie } : p
));
```

Ces opérations sont la base des futures fonctions CRUD côté navigateur. Pour ce lot, toutes les données restent en mémoire : un rafraîchissement réinitialise la page. La persistance sera abordée ultérieurement.

## 6. La propagation des événements

Un clic peut remonter d'un bouton vers son conteneur. Si un conteneur et un bouton ont chacun `onClick`, ils peuvent tous les deux réagir. Deux solutions possibles : choisir une structure avec des boutons indépendants, ou arrêter la propagation de façon ciblée avec `event.stopPropagation()`.

- `event.preventDefault()` : empêche un comportement natif, comme la soumission HTTP d'un formulaire.
- `event.stopPropagation()` : empêche l'événement de remonter à un parent.

Ne pas en abuser : il est généralement plus clair de gérer chaque action sur l'élément approprié.

## 7. Erreurs typiques et débogage

- L'interface ne change pas : une variable locale a été modifiée au lieu d'un état React.
- Le compteur saute des valeurs : des mises à jour utilisent un état périmé ; vérifier la forme fonctionnelle.
- Le bouton agit dès le chargement : `onClick={maFonction()}` au lieu de `onClick={maFonction}`.
- Les favoris sont incohérents : mutation directe d'un tableau au lieu de `map`, `filter` ou spread.
- L'action se déclenche deux fois dans le DOM : vérifier les événements du parent ; ne pas confondre ce cas avec les vérifications de développement de `StrictMode`.

## Mini-défi sans corrigé immédiat

Ajouter un bouton « Afficher tous les projets » à `ReactLab`. Le bouton doit alterner entre seulement les projets publiés et l'ensemble du tableau **sans modifier les données sources**.

**Sources :** [React — Responding to Events](https://react.dev/learn/responding-to-events), [State: A Component's Memory](https://react.dev/learn/state-a-components-memory), [Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state).
