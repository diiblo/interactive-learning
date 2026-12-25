# Corrigé TP 02 — Réutiliser une logique de stockage

**Chapitre 11** · [[02 - Interactivite et etat/11 - Hooks Context et Reducer/TP/TP 02 - Réutiliser une logique de stockage|Retour à l’énoncé]]

## Une solution possible

```jsx
import { useEffect, useState } from 'react';
function useLocalStorage(cle, depart) {
  const [valeur, setValeur] = useState(() => {
    try { const brute = localStorage.getItem(cle); return brute === null ? depart : JSON.parse(brute); }
    catch { return depart; }
  });
  useEffect(() => { localStorage.setItem(cle, JSON.stringify(valeur)); }, [cle, valeur]);
  return [valeur, setValeur];
}
export default function Pseudo() {
  const [pseudo, setPseudo] = useLocalStorage('react-lot04-pseudo', '');
  return <label>Pseudo <input value={pseudo} onChange={e => setPseudo(e.target.value)} /></label>;
}
```

## Pourquoi cela fonctionne

La logique d’accès externe est concentrée dans le Hook. Ici, l’interface est client Vite : pour le SSR, la lecture initiale devrait être adaptée.

## Vérification concrète

Écrire « Camille », actualiser : Camille reste ; corrompre la clé dans les outils navigateur : fallback sans plantage.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
