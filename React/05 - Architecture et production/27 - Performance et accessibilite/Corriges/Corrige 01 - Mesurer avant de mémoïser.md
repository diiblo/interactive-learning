# Corrigé 01 — Mesurer avant de mémoïser

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

L’optimisation ne doit jamais changer le résultat. `useMemo` cache une valeur pendant le rendu quand ses dépendances sont identiques.

## Solution de référence

```ts
const shown = useMemo(() => filterTasks(tasks, query), [tasks, query]);
// Variante de référence avant optimisation :
// const shown = filterTasks(tasks, query);
// Réalise les mesures sur un build de production, pas seulement en mode StrictMode. 
```

## Contrôle de la solution

Ajoute un tableau « scénario / avant / après / décision ». Aucun gain mesurable ? Garde la version la plus lisible.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/27 - Performance et accessibilite/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/27 - Performance et accessibilite/TP/TP 01 - Mesurer avant de mémoïser|Relire l'énoncé]].
