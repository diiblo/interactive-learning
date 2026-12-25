# Démonstration guidée — Ajouter un projet avec validation

**But :** réutiliser un formulaire contrôlé pour modifier une liste.

```jsx
import { useState } from 'react';
export default function App() {
  const [titre, setTitre] = useState('');
  const [liste, setListe] = useState([]);
  const [erreur, setErreur] = useState('');
  function ajouter(e) {
    e.preventDefault();
    const propre = titre.trim();
    if (propre.length < 3) { setErreur('Le titre doit contenir au moins 3 caractères.'); return; }
    setListe(l => [...l, { id: crypto.randomUUID(), titre: propre }]);
    setTitre(''); setErreur('');
  }
  return <main><h1>Projets ({liste.length})</h1>
    <form onSubmit={ajouter} noValidate>
      <label htmlFor="nouveau">Titre</label>
      <input id="nouveau" value={titre} onChange={e => setTitre(e.target.value)} aria-invalid={Boolean(erreur)} aria-describedby={erreur ? 'err' : undefined} />
      {erreur && <p id="err" role="alert">{erreur}</p>}
      <button type="submit">Ajouter</button>
    </form>
    <ul>{liste.map(p => <li key={p.id}>{p.titre}</li>)}</ul>
  </main>;
}
```

**Teste :** titre vide, espaces seuls, titre de deux caractères, titre de quatre caractères, deux ajouts successifs et touche Entrée. Explique pourquoi le tableau se met à jour sans utiliser `push`.
