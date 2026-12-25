# Corrigé 05 — Coordonner des filtres et des compteurs

**Chapitre 09 · Correspond au :** [[02 - Interactivite et etat/09 - Communication entre composants/TP/TP 05 - Coordonner des filtres et des compteurs|TP 05]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
const initiaux = [{ id: 'a', titre: 'Portfolio', favori: true }, { id: 'b', titre: 'Catalogue', favori: false }, { id: 'c', titre: 'Carnet', favori: true }];
function Filtres({ texte, onTexte, seulement, onSeulement }) {
  return <div><label>Recherche <input value={texte} onChange={e => onTexte(e.target.value)} /></label>
    <label><input type="checkbox" checked={seulement} onChange={e => onSeulement(e.target.checked)} /> Favoris</label></div>;
}
function Resultats({ projets }) { return <section><h2>{projets.length} résultat(s)</h2><ul>{projets.map(p => <li key={p.id}>{p.titre}</li>)}</ul></section>; }
export default function App() {
  const [texte, setTexte] = useState(''); const [seulement, setSeulement] = useState(false);
  const visibles = initiaux.filter(p => (!seulement || p.favori) && p.titre.toLocaleLowerCase('fr').includes(texte.trim().toLocaleLowerCase('fr')));
  return <main><h1>Explorer</h1><Filtres texte={texte} onTexte={setTexte} seulement={seulement} onSeulement={setSeulement} /><Resultats projets={visibles} /></main>;
}
```

## Pourquoi cette solution fonctionne

Les critères sont des états ; le résultat filtré et son compteur sont des **valeurs dérivées**.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Les deux filtres fonctionnent ensemble et le compteur indique les éléments réellement visibles.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
