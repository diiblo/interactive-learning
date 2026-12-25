# Corrigé TP 02 — Synchroniser le titre du navigateur

**Chapitre 10** · [[02 - Interactivite et etat/10 - Effets et references/TP/TP 02 - Synchroniser le titre du navigateur|Retour à l’énoncé]]

## Une solution possible

```jsx
import { useEffect } from 'react';
export default function TitreProjets({ projets }) {
  const nombre = projets.filter(p => p.publie).length;
  useEffect(() => {
    const precedent = document.title;
    document.title = `Mes projets (${nombre})`;
    return () => { document.title = precedent; };
  }, [nombre]);
  return <p>{nombre} projet(s) publié(s)</p>;
}
```

## Pourquoi cela fonctionne

Ici, `document.title` est un système externe ; le nettoyage remet le titre précédent. Le calcul `nombre` reste hors effet.

## Vérification concrète

Si `projets` gagne un projet publié, le titre augmente ; si la section est démontée, l’ancien titre revient.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
