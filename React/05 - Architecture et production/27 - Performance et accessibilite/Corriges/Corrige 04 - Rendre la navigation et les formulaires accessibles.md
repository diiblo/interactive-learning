# Corrigé 04 — Rendre la navigation et les formulaires accessibles

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

La structure HTML est le premier outil d’accessibilité : elle simplifie aussi les locators des tests.

## Solution de référence

```tsx
<a href="#contenu" className="skip-link">Aller au contenu</a>
<main id="contenu">...</main>
<label htmlFor="task-title">Nouvelle tâche</label>
<input id="task-title" aria-invalid={Boolean(error)}
  aria-describedby={error ? 'task-error' : undefined} />
{error && <p id="task-error" role="alert">{error}</p>}
/* CSS */
:focus-visible { outline: 3px solid #cf5d0b; outline-offset: 3px; }
```

## Contrôle de la solution

L’erreur doit se supprimer ou se mettre à jour quand l’utilisateur corrige sa saisie, et les indications doivent être compréhensibles.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/27 - Performance et accessibilite/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/27 - Performance et accessibilite/TP/TP 04 - Rendre la navigation et les formulaires accessibles|Relire l'énoncé]].
