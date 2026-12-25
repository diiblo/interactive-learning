# Corrigé 06 — Créer une galerie avec favoris et compteur

**Chapitre 07 · Correspond au :** [[02 - Interactivite et etat/07 - Evenements et useState/TP/TP 06 - Créer une galerie avec favoris et compteur|TP 06]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
const initiaux = [{ id: 'a', titre: 'Portfolio', favori: false }, { id: 'b', titre: 'Catalogue', favori: true }, { id: 'c', titre: 'Blog', favori: false }];
export default function App() {
  const [projets, setProjets] = useState(initiaux);
  const [seulement, setSeulement] = useState(false);
  const total = projets.filter(p => p.favori).length;
  const visibles = seulement ? projets.filter(p => p.favori) : projets;
  function basculer(id) { setProjets(l => l.map(p => p.id === id ? { ...p, favori: !p.favori } : p)); }
  return <main><h1>Mes projets · {total} favori(s)</h1>
    <label><input type="checkbox" checked={seulement} onChange={e => setSeulement(e.target.checked)} /> Favoris seulement</label>
    <ul>{visibles.map(p => <li key={p.id}>{p.titre} <button type="button" aria-pressed={p.favori} onClick={() => basculer(p.id)}>{p.favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}</button></li>)}</ul>
    {visibles.length === 0 && <p>Aucun favori pour le moment.</p>}
  </main>;
}
```

## Pourquoi cette solution fonctionne

Le nombre de favoris se **calcule** ; inutile de garder `total` dans un second état.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Le total et la liste restent cohérents après plusieurs clics et après désactivation du filtre.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
