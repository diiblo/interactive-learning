# Chapitre 10 — `useEffect`, `useRef` et le cycle de rendu

**Objectif :** comprendre *quand* React rend l'interface, *pourquoi* un effet s'exécute et *comment* manipuler une référence sans déclencher de rendu.

## 1. Déclenchement, rendu, validation

Quand l'utilisateur clique ou quand une prop change, React peut appeler le composant pour calculer un nouvel arbre d'éléments. Il compare ensuite ce résultat et met à jour le DOM lorsque nécessaire. Après cette mise à jour, les **Effects** peuvent synchroniser l'application avec quelque chose qui existe en dehors de React (timer, abonnement, API du navigateur, stockage local).

La fonction du composant doit rester **pure** : un rendu n'envoie pas de requête de manière incontrôlée, n'écrit pas dans le `localStorage` et ne modifie pas directement le DOM. Le rendu décrit simplement l'interface.

```jsx
function Resume({ taches }) {
  // Calcul dérivé : pas de state et pas de useEffect nécessaires.
  const terminees = taches.filter(t => t.terminee).length;
  return <p>{terminees} / {taches.length} terminées</p>;
}
```

## 2. Quand employer `useEffect` ?

`useEffect(setup, dependances)` établit un lien avec un système externe. Sa fonction peut retourner un *cleanup* pour retirer ce lien. Il s'exécute après la validation de l'interface. Exemple : enregistrer la sélection dans le stockage du navigateur.

```jsx
import { useEffect, useState } from 'react';

function Preference() {
  const [mode, setMode] = useState(() =>
    localStorage.getItem('reactlab-mode') ?? 'clair'
  );
  useEffect(() => {
    localStorage.setItem('reactlab-mode', mode);
  }, [mode]);
  return <button type="button" onClick={() =>
    setMode(m => m === 'clair' ? 'sombre' : 'clair')}>Mode : {mode}</button>;
}
```

**Précision :** ce petit exemple fonctionne dans une application **uniquement cliente** comme notre projet Vite. En SSR, l'accès à `localStorage` pendant le rendu est impossible : cette distinction sera approfondie au chapitre 28.

## 3. Les dépendances ne sont pas facultatives

- **Aucun tableau** : l'effet fonctionne après chaque rendu.
- **`[]`** : fonctionne après le montage et nettoie au démontage. En développement avec `StrictMode`, React peut exécuter un cycle supplémentaire montage/nettoyage pour détecter les défauts.
- **`[id]`** : se relance quand `id` change, en nettoyant d'abord l'ancien effet.

N'enlève pas artificiellement une dépendance signalée par le linter pour empêcher un effet de tourner : corrige d'abord le modèle de données.

## 4. Nettoyer un timer

```jsx
import { useEffect, useState } from 'react';

function Horloge() {
  const [heure, setHeure] = useState(() => new Date());
  useEffect(() => {
    const identifiant = window.setInterval(() => setHeure(new Date()), 1000);
    return () => window.clearInterval(identifiant);
  }, []);
  return <time>{heure.toLocaleTimeString('fr-FR')}</time>;
}
```

Un effet qui installe un timer ou un écouteur doit généralement retourner la fonction qui le retire. Sinon, on risque des mises à jour multiples ou des fuites de ressources.

## 5. `useRef` : garder une valeur sans rendre

`useRef(initialValue)` retourne le **même objet** aux rendus suivants ; sa propriété `.current` est modifiable, mais ce changement ne provoque **aucun nouveau rendu**. On l'utilise notamment pour un nœud DOM ou un identifiant de timer.

```jsx
import { useRef } from 'react';

function Recherche() {
  const inputRef = useRef(null);
  return <div>
    <label htmlFor="cherche">Rechercher</label>
    <input id="cherche" ref={inputRef} />
    <button type="button" onClick={() => inputRef.current?.focus()}>
      Placer le curseur
    </button>
  </div>;
}
```

**Ne pas** utiliser une ref pour des données qui doivent apparaître à l'écran : choisir `useState`. Éviter de lire ou écrire `.current` pendant le rendu ; la lire dans les handlers ou les effets.

## 6. Chargement, annulation et course de réponses

Lorsqu'un effet lit une ressource asynchrone, une nouvelle valeur de recherche peut arriver avant la réponse précédente. Utiliser un `AbortController` ou une variable de nettoyage, puis afficher chargement et erreur. Pour des usages de production, les outils spécialisés de requêtes et de cache seront étudiés au chapitre 15.

```jsx
useEffect(() => {
  const controller = new AbortController();
  async function charger() {
    try {
      const reponse = await fetch(`/api/projets/${id}`, { signal: controller.signal });
      if (!reponse.ok) throw new Error('Réponse indisponible');
      setProjet(await reponse.json());
    } catch (erreur) {
      if (erreur.name !== 'AbortError') setErreur(erreur.message);
    }
  }
  charger();
  return () => controller.abort();
}, [id]);
```

Ce fragment suppose que `id`, `setProjet` et `setErreur` existent dans le composant ; il illustre le schéma d'annulation et non une API réellement fournie par ReactLab.

## 7. Pièges habituels

- Calculer `total` via un effet puis `setTotal` alors qu'un simple `filter` suffit : rendu inutile et état redondant.
- Ajouter un `addEventListener` sans le retirer.
- Utiliser `ref.current++` comme compteur affiché : l'interface ne se rafraîchit pas.
- Oublier que `StrictMode` peut répéter le cycle setup/cleanup **en développement**.
- Sauvegarder en stockage des objets sans `JSON.stringify`, ou lire du JSON sans `try/catch`.

## 8. Application à ReactLab

La V4 conservera la recherche et les favoris de la V3 et ajoutera : *sauvegarde locale des projets*, *mise à jour du titre de l'onglet* et *bouton de focus sur la recherche*. Le nombre de résultats reste une valeur dérivée, **pas** un état supplémentaire.

**Sources officielles :** [useEffect](https://react.dev/reference/react/useEffect), [useRef](https://react.dev/reference/react/useRef), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect).
