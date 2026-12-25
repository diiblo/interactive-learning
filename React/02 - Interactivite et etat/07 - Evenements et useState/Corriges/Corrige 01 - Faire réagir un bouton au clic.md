# Corrigé 01 — Faire réagir un bouton au clic

**Chapitre 07 · Correspond au :** [[02 - Interactivite et etat/07 - Evenements et useState/TP/TP 01 - Faire réagir un bouton au clic|TP 01]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
export default function App() {
  function handleClick() { console.log('Bonjour depuis React !'); }
  return <main><h1>Événements</h1><button type="button" onClick={handleClick}>Dire bonjour</button></main>;
}
```

## Pourquoi cette solution fonctionne

Ne pas écrire `onClick={handleClick()}` : les parenthèses exécuteraient la fonction pendant le rendu.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

La console reste silencieuse avant le clic ; chaque clic produit un message.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
