# Corrigé du TP 02 — Créer un premier composant App lisible

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/03 - Premier projet Vite/TP/TP 02 - Créer un premier composant App lisible|retour à l’énoncé]].

## Solution de référence

**`src/App.jsx`**

```jsx
export default function App() {
  const prenom = 'Alex';
  return (
    <main>
      <h1>Bonjour, je suis {prenom}</h1>
      <p>Je découvre React.</p>
      <a href="https://fr.react.dev/learn">Documentation React</a>
    </main>
  );
}
```

Le fichier `src/main.jsx` du squelette Vite continue d’importer `App`.

## Pourquoi cette solution ?

La fonction `App` décrit l’interface ; les accolades interpolent une valeur JavaScript. Aucun accès direct à `document.querySelector` n’est requis.

## Test et variante

Change `prenom` à `Mina` et vérifie que le titre devient « Bonjour, je suis Mina ».

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
