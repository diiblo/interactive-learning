# Corrigé du TP 05 — Afficher une liste de compétences depuis un tableau

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/03 - Premier projet Vite/TP/TP 05 - Afficher une liste de compétences depuis un tableau|retour à l’énoncé]].

## Solution de référence

**`src/App.jsx`**

```jsx
const competences = [
  { id: 1, nom: 'HTML' },
  { id: 2, nom: 'CSS' },
  { id: 3, nom: 'JavaScript' },
];

export default function App() {
  return (
    <main>
      <h1>ReactLab</h1>
      <section aria-labelledby="titre-competences">
        <h2 id="titre-competences">Mes compétences</h2>
        <ul>
          {competences.map((c) => <li key={c.id}>{c.nom}</li>)}
        </ul>
      </section>
    </main>
  );
}
```

## Pourquoi cette solution ?

La `key` ne s’affiche pas : React l’utilise pour reconnaître les éléments rendus dans une liste. L’identifiant est stable même si le tableau est réordonné.

## Test et variante

Ajoute `{ id: 4, nom: "React" }` puis vérifie que la page affiche quatre compétences.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
