# Corrigé 03 — Fractionner une fonctionnalité avec React.lazy

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Les imports dynamiques permettent le découpage du code. L’effet réel dépend de la taille du module et du nombre de chargements réseau.

## Solution de référence

```tsx
import { lazy, Suspense } from 'react';
const TaskStats=lazy(()=>import('./TaskStats'));
function StatsPanel({total,done}:{total:number;done:number}){
  return <Suspense fallback={<p role="status">Chargement…</p>}>
    <TaskStats total={total} done={done}/>
  </Suspense>;
}
```

## Contrôle de la solution

Sur une application aussi petite, le coût d’un chunk séparé peut dépasser son bénéfice. Mesure avant de généraliser.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/27 - Performance et accessibilite/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/27 - Performance et accessibilite/TP/TP 03 - Fractionner une fonctionnalité avec React.lazy|Relire l'énoncé]].
