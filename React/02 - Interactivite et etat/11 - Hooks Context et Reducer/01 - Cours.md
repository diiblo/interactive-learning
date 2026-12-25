# Chapitre 11 — Custom Hooks, Context et `useReducer`

**Objectif :** centraliser les règles de modification de tâches, partager leur état entre écrans et créer des Hooks réutilisables.

## 1. Trois problèmes distincts

Quand l'interface grandit, plusieurs difficultés apparaissent :

1. Des composants répètent la même logique (ex. stockage local).
2. Les données doivent traverser de nombreux composants sans que chaque étape s'en serve (*prop drilling*).
3. Les modifications d'une liste deviennent nombreuses et compliquées.

Les réponses sont différentes : **Custom Hook** pour la logique réutilisable, **Context** pour la diffusion de valeurs et **Reducer** pour organiser les transitions d'état. Il n'est pas nécessaire de tout utiliser sur une petite carte isolée.

## 2. Extraire un Custom Hook

Un Hook personnalisé est une fonction qui commence par `use` et peut appeler d'autres Hooks. Les mêmes règles s'appliquent : appel en haut d'un composant ou d'un autre Hook, jamais dans une condition.

```jsx
import { useEffect, useState } from 'react';

export function useLocalStorage(cle, valeurInitiale) {
  const [valeur, setValeur] = useState(() => {
    try {
      const brute = localStorage.getItem(cle);
      return brute === null ? valeurInitiale : JSON.parse(brute);
    } catch { return valeurInitiale; }
  });
  useEffect(() => {
    localStorage.setItem(cle, JSON.stringify(valeur));
  }, [cle, valeur]);
  return [valeur, setValeur];
}
```

Ce Hook est destiné ici à **Vite côté navigateur**. Il doit être adapté à une application SSR. Un Hook personnalisé ne partage **pas automatiquement** son état entre plusieurs composants : chaque appel possède son propre état local.

## 3. Gérer les transitions avec un reducer

Un reducer est une fonction **pure** `(etat, action) => nouvelEtat`. Elle ne modifie pas l'état d'entrée et ne déclenche pas d'effets réseau ou de stockage.

```jsx
function tachesReducer(etat, action) {
  switch (action.type) {
    case 'ajouter':
      return [...etat, action.tache];
    case 'basculer':
      return etat.map(t => t.id === action.id
        ? { ...t, terminee: !t.terminee } : t);
    case 'supprimer':
      return etat.filter(t => t.id !== action.id);
    default:
      return etat;
  }
}
```

```jsx
const [taches, dispatch] = useReducer(tachesReducer, []);
dispatch({ type: 'ajouter', tache: { id: crypto.randomUUID(), titre: 'Réviser', terminee: false } });
```

`dispatch` décrit **ce qui s'est passé**. Le reducer détermine **comment** l'état change. Dans un projet sérieux, préférez des actions nommées sans ambiguïté et un comportement explicite pour les actions inconnues (dans TaskFlow, elles lèvent une erreur).

## 4. Context : éviter les props intermédiaires

```jsx
import { createContext, useContext } from 'react';
const TachesContext = createContext(null);

function TachesProvider({ children }) {
  const [taches, dispatch] = useReducer(tachesReducer, []);
  return <TachesContext.Provider value={{ taches, dispatch }}>
    {children}
  </TachesContext.Provider>;
}

function useTaches() {
  const valeur = useContext(TachesContext);
  if (!valeur) throw new Error('useTaches doit être utilisé dans TachesProvider');
  return valeur;
}
```

Le fournisseur (`Provider`) doit envelopper les composants consommateurs. Le Context transporte la valeur ; il ne remplace ni la validation métier ni les règles d'accès côté serveur.

## 5. Combiner Context et Reducer proprement

Dans **TaskFlow**, le provider conservera les données de tâches, le reducer gérera les actions, et les pages pourront appeler `useTaches()` sans transporter les props dans chaque composant. Les informations temporaires (texte d'un champ, filtre de saisie) resteront **locales** à leur page : tout n'a pas sa place dans un Context.

La persistance sera un effet du provider, distinct du reducer. Chaque mise à jour de tâches déclenche l'enregistrement ; l'initialisation lit la valeur précédente avec une fonction d'initialisation paresseuse.

## 6. Choisir la bonne portée de l'état

| Besoin | Outil adapté |
|---|---|
| Ouvrir une boîte locale | `useState` |
| Résultat calculé d'une liste | Variable dérivée pendant le rendu |
| Réutiliser la logique de stockage | Custom Hook |
| Actions multiples sur une liste | `useReducer` |
| Consommer les mêmes tâches dans plusieurs pages | Context + `useReducer` |
| Partager une donnée depuis un serveur | Requêtes et cache (chapitre 15) |

## 7. Débogage et validation

- Si l'état semble partagé sans l'être, vérifier que les composants utilisent le **même provider**.
- Si un reducer modifie `etat.push(...)`, remplacer par une nouvelle liste.
- Si un Hook est appelé dans une fonction JavaScript ordinaire, remonter son appel dans un composant ou Custom Hook.
- Tester le reducer en lui transmettant un état initial, une action, puis en vérifiant le nouvel état et l'absence de mutation.
- Ne pas utiliser Context pour diffuser des secrets ou des permissions de sécurité : le navigateur est contrôlé par l'utilisateur.

**Sources officielles :** [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks), [Extracting State Logic into a Reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer), [Reducer et Context](https://react.dev/learn/scaling-up-with-reducer-and-context).
