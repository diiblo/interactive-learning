# Corrigé 03 — Remonter un filtre vers une galerie

**Chapitre 09 · Correspond au :** [[02 - Interactivite et etat/09 - Communication entre composants/TP/TP 03 - Remonter un filtre vers une galerie|TP 03]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
const initiaux = [{ id: 'a', titre: 'Portfolio' }, { id: 'b', titre: 'Catalogue' }, { id: 'c', titre: 'Carnet' }];
function Recherche({ valeur, onChanger }) { return <label>Rechercher <input value={valeur} onChange={e => onChanger(e.target.value)} /></label>; }
function Galerie({ projets }) { return projets.length ? <ul>{projets.map(p => <li key={p.id}>{p.titre}</li>)}</ul> : <p>Aucun résultat.</p>; }
export default function App() {
  const [requete, setRequete] = useState('');
  const visibles = initiaux.filter(p => p.titre.toLocaleLowerCase('fr').includes(requete.trim().toLocaleLowerCase('fr')));
  return <main><h1>Galerie</h1><Recherche valeur={requete} onChanger={setRequete} /><Galerie projets={visibles} /></main>;
}
```

## Pourquoi cette solution fonctionne

Le filtrage est calculé au rendu ; il n’y a pas de second tableau d’état à synchroniser.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

La recherche ignore la casse et un résultat vide affiche un message explicite.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
