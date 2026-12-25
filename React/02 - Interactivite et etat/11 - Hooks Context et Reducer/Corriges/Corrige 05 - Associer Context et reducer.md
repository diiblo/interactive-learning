# Corrigé TP 05 — Associer Context et reducer

**Chapitre 11** · [[02 - Interactivite et etat/11 - Hooks Context et Reducer/TP/TP 05 - Associer Context et reducer|Retour à l’énoncé]]

## Une solution possible

```jsx
import { createContext, useContext, useReducer, useState } from 'react';
const Contexte = createContext(null);
function reducer(etat, action) {
  if (action.type === 'ajouter') return [...etat, action.tache];
  throw new Error('Action inconnue');
}
function Provider({ children }) {
  const [taches, dispatch] = useReducer(reducer, []);
  return <Contexte.Provider value={{ taches, dispatch }}>{children}</Contexte.Provider>;
}
function useTaches() { const c = useContext(Contexte); if (!c) throw new Error('Provider manquant'); return c; }
function AjouterTache() {
  const [titre, setTitre] = useState(''); const { dispatch } = useTaches();
  function ajouter(e) { e.preventDefault(); if (!titre.trim()) return;
    dispatch({ type: 'ajouter', tache: { id: crypto.randomUUID(), titre: titre.trim(), terminee: false } }); setTitre(''); }
  return <form onSubmit={ajouter}><label>Titre <input value={titre} onChange={e => setTitre(e.target.value)} /></label><button>Ajouter</button></form>;
}
function Resume() { const { taches } = useTaches(); return <p>{taches.filter(t => !t.terminee).length} restantes</p>; }
export default function Demo() { return <Provider><AjouterTache /><Resume /></Provider>; }
```

## Pourquoi cela fonctionne

Le formulaire garde son brouillon local. Seul l’état de la liste est réellement partagé.

## Vérification concrète

Ajouter une tâche dans `AjouterTache` actualise immédiatement le compteur de `Resume`.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
