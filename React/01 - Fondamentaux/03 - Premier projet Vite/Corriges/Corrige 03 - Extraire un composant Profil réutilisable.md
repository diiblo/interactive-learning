# Corrigé du TP 03 — Extraire un composant Profil réutilisable

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/03 - Premier projet Vite/TP/TP 03 - Extraire un composant Profil réutilisable|retour à l’énoncé]].

## Solution de référence

**`src/Profil.jsx`**

```jsx
export default function Profil({ nom, metier }) {
  return (
    <article>
      <h2>{nom}</h2>
      <p>{metier}</p>
    </article>
  );
}
```

**`src/App.jsx`**

```jsx
import Profil from './Profil.jsx';
export default function App() {
  return (
    <main>
      <h1>L’équipe ReactLab</h1>
      <Profil nom="Alex" metier="Développeur" />
      <Profil nom="Mina" metier="Designer" />
    </main>
  );
}
```

## Pourquoi cette solution ?

Une prop est reçue du parent : `Profil` a une responsabilité unique, afficher les informations transmises. L’utilisation détaillée des props arrivera au chapitre 05.

## Test et variante

Ajoute une troisième carte sans modifier `Profil.jsx`.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
