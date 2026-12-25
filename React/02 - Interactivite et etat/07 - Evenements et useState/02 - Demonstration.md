# Démonstration guidée — D'une galerie statique aux favoris

**But :** apprendre à faire évoluer l'état sans modifier les données sources.

1. Dans `src/App.jsx`, importe `useState` et les données `projets`.
2. Copie le tableau initial dans un état React.
3. Ajoute `favori: false` lorsqu'une donnée ne possède pas encore cette propriété.
4. Mets un bouton par projet et transforme le tableau avec `map`.
5. Calcule le total des favoris avec `filter`.

```jsx
import { useState } from 'react';
import { projets as donnees } from './data/portfolio.js';

export default function App() {
  const [projets, setProjets] = useState(() => donnees.map(p => ({ ...p, favori: false })));
  function basculer(id) {
    setProjets(l => l.map(p => p.id === id ? { ...p, favori: !p.favori } : p));
  }
  const favoris = projets.filter(p => p.favori).length;
  return <main><h1>{favoris} favori(s)</h1><ul>{projets.map(p =>
    <li key={p.id}>{p.titre} <button type="button" aria-pressed={p.favori} onClick={() => basculer(p.id)}>{p.favori ? '★ Retirer' : '☆ Favori'}</button></li>
  )}</ul></main>;
}
```

**Expérimente :** ajoute et retire le même favori plusieurs fois. Le nombre et le libellé doivent toujours être cohérents. Un rechargement remet les valeurs initiales : c'est normal, il n'y a pas encore de stockage persistant.
