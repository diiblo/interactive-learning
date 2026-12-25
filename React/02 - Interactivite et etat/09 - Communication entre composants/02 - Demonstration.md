# Démonstration guidée — Filtrer avec deux enfants

**But :** distinguer propriétaire d'un état et composants qui le consomment.

```jsx
import { useState } from 'react';
const projets = [{ id: '1', titre: 'Portfolio' }, { id: '2', titre: 'Catalogue' }];
function Recherche({ valeur, onChanger }) {
  return <label>Filtrer <input value={valeur} onChange={e => onChanger(e.target.value)} /></label>;
}
function Galerie({ donnees }) {
  return donnees.length ? <ul>{donnees.map(p => <li key={p.id}>{p.titre}</li>)}</ul> : <p>Aucun projet.</p>;
}
export default function App() {
  const [filtre, setFiltre] = useState('');
  const visibles = projets.filter(p => p.titre.toLocaleLowerCase('fr').includes(filtre.toLocaleLowerCase('fr')));
  return <main><h1>Recherche</h1><Recherche valeur={filtre} onChanger={setFiltre} /><Galerie donnees={visibles} /></main>;
}
```

**Parcours de l'information :** frappe dans l'input → `onChanger` → `setFiltre` dans `App` → nouveau rendu → recalcul `visibles` → prop `donnees` → affichage dans `Galerie`.

**Teste :** `port`, `CAT`, `xyz`, chaîne vide. Il n'y a **pas** de `useEffect` ni de tableau filtré dans un nouvel état.
