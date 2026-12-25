# Corrigé TP 01 — Écrire un premier Custom Hook

**Chapitre 11** · [[02 - Interactivite et etat/11 - Hooks Context et Reducer/TP/TP 01 - Écrire un premier Custom Hook|Retour à l’énoncé]]

## Une solution possible

```jsx
import { useState } from 'react';
function useBasculer(initial = false) {
  const [actif, setActif] = useState(initial);
  const basculer = () => setActif(a => !a);
  return [actif, basculer];
}
export default function Panneau() {
  const [ouvert, basculer] = useBasculer();
  return <section>
    <button type="button" aria-expanded={ouvert} onClick={basculer}>
      {ouvert ? 'Masquer' : 'Afficher'} les détails
    </button>
    {ouvert && <p>Les détails sont visibles.</p>}
  </section>;
}
```

## Pourquoi cela fonctionne

Un Custom Hook réutilise une logique ; deux appels créent deux états distincts. Il ne faut pas l’appeler comme un gestionnaire de clic.

## Vérification concrète

Le même Hook peut être utilisé par deux composants sans que leurs panneaux se contrôlent entre eux.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
