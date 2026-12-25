# Corrigé TP 05 — Sauvegarder une préférence locale

**Chapitre 10** · [[02 - Interactivite et etat/10 - Effets et references/TP/TP 05 - Sauvegarder une préférence locale|Retour à l’énoncé]]

## Une solution possible

```jsx
import { useEffect, useState } from 'react';
const CLE = 'react-lot04-compact';
export default function ModeCompact() {
  const [compact, setCompact] = useState(() => localStorage.getItem(CLE) === 'true');
  useEffect(() => { localStorage.setItem(CLE, String(compact)); }, [compact]);
  return <button type="button" aria-pressed={compact}
    onClick={() => setCompact(c => !c)}>
    {compact ? 'Mode compact activé' : 'Mode normal activé'}
  </button>;
}
```

## Pourquoi cela fonctionne

Le navigateur héberge la préférence, non une base de données. L’effet écrit à chaque changement de `compact` ; le calcul initial ne se répète pas.

## Vérification concrète

Choisir Mode compact, recharger : le bouton reste actif ; choisir Mode normal puis recharger : il est désactivé.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
