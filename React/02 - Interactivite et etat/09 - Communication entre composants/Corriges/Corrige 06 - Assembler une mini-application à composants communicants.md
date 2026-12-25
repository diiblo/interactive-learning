# Corrigé 06 — Assembler une mini-application à composants communicants

**Chapitre 09 · Correspond au :** [[02 - Interactivite et etat/09 - Communication entre composants/TP/TP 06 - Assembler une mini-application à composants communicants|TP 06]]

## Solution fonctionnelle

Remplace **temporairement** `src/App.jsx` dans le laboratoire Vite par le composant ci-dessous. Il est autonome et contient les imports nécessaires.

```jsx
import { useState } from 'react';
function Formulaire({ onAjouter }) {
  const [titre, setTitre] = useState('');
  function soumettre(e) { e.preventDefault(); const val = titre.trim(); if (val.length < 3) return; onAjouter({ id: crypto.randomUUID(), titre: val }); setTitre(''); }
  return <form onSubmit={soumettre}><label>Projet <input required minLength={3} value={titre} onChange={e => setTitre(e.target.value)} /></label><button type="submit">Ajouter</button></form>;
}
function BarreRecherche({ valeur, onChanger }) { return <label>Recherche <input value={valeur} onChange={e => onChanger(e.target.value)} /></label>; }
function Liste({ projets, onSupprimer }) { return projets.length ? <ul>{projets.map(p => <li key={p.id}>{p.titre} <button type="button" onClick={() => onSupprimer(p.id)}>Supprimer</button></li>)}</ul> : <p>Aucun résultat.</p>; }
export default function App() {
  const [projets, setProjets] = useState([]); const [recherche, setRecherche] = useState('');
  const visibles = projets.filter(p => p.titre.toLocaleLowerCase('fr').includes(recherche.trim().toLocaleLowerCase('fr')));
  return <main><h1>Gestion de projets · {projets.length} au total</h1>
    <Formulaire onAjouter={p => setProjets(l => [...l, p])} />
    <BarreRecherche valeur={recherche} onChanger={setRecherche} />
    <Liste projets={visibles} onSupprimer={id => setProjets(l => l.filter(p => p.id !== id))} />
  </main>;
}
```

## Pourquoi cette solution fonctionne

Le formulaire possède seulement le brouillon local ; le parent possède la liste réelle et le filtre. Chaque composant a une responsabilité précise.

- Les actions partent d'un événement, jamais d'une modification directe du DOM.
- Lorsque l'état change, React recalcule l'affichage et les valeurs dérivées.
- Les données sont copiées avant transformation (`map`, `filter`, spread) lorsqu'il faut conserver une collection immuable.

## Vérification manuelle

Ajouter deux projets, rechercher un titre, puis supprimer une ligne : chaque vue se met à jour sans doublon.

Après validation, remets le projet de référence à jour si tu avais remplacé `src/App.jsx` : chaque TP représente un exercice indépendant. Pour le projet intégré du lot, consulte `Ressources/Code/ReactLab-Lot03`.

## À retenir

Réécris le mécanisme central sans copier-coller ; explique la différence entre **état**, **props**, **gestionnaire d'événement** et **valeur calculée**.
