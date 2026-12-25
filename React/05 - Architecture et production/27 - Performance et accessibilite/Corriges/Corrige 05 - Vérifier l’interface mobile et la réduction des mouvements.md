# Corrigé 05 — Vérifier l’interface mobile et la réduction des mouvements

> **À consulter après l’essai personnel.** Une autre solution peut être valable si elle respecte le contrat.

## Raisonnement

Le responsive ne consiste pas seulement à réduire la largeur : l’ordre de lecture et l’interaction restent importants.

## Solution de référence

```ts
@media (max-width: 550px) {
  .form-row { flex-direction: column; align-items: stretch; }
  .form-row input, .form-row button { width: 100%; }
}
@media (prefers-reduced-motion: no-preference) {
  button { transition: background-color .15s ease; }
}
button:focus-visible, input:focus-visible {
  outline: 3px solid #cf5d0b; outline-offset: 3px;
}
```

## Contrôle de la solution

Complète le test Playwright `page.setViewportSize({width:390,height:844})` par une inspection manuelle à 320 px et au zoom.

## Pièges à éviter

- Ne fais pas reposer le test sur une classe CSS ou une implémentation privée si tu peux observer le résultat utilisateur.
- Une suite qui passe ne remplace pas une revue des cas d'erreur et des limites du navigateur simulé.

## Pour aller plus loin

Adapte ce TP au **Projet 03 — TeamSpace**, sans retirer les vérifications d'autorisation côté serveur. [[05 - Architecture et production/27 - Performance et accessibilite/00 - Parcours|Retour au chapitre]] · [[05 - Architecture et production/27 - Performance et accessibilite/TP/TP 05 - Vérifier l’interface mobile et la réduction des mouvements|Relire l'énoncé]].
