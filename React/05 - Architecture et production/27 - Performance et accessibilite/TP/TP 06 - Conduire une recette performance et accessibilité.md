# TP 06 — Conduire une recette performance et accessibilité

**Chapitre :** 27 · **Difficulté :** Défi · **Durée indicative :** 45 à 67 minutes

## Situation

Avant une livraison, tu dois pouvoir expliquer ce qui a été mesuré, testé et ce qui reste à vérifier.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/27 - Performance et accessibilite/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/27 - Performance et accessibilite/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Lance `npm test`, `npm run e2e` et `npm run build`.
2. Ajoute un audit automatique avec `@axe-core/playwright`.
3. Inspecte manuellement le clavier et le focus ; note les limites de l’audit.
4. Mesure les performances d’une build de production et consigne LCP, INP, CLS quand des données valides existent.
5. Rédige cinq critères d’acceptation qualité pour TeamSpace.

## Critères de réussite

- [ ] Suite de tests exécutée et résultats notés.
- [ ] Audit automatique ET contrôle clavier manuel effectués.
- [ ] Aucune affirmation de performance sans mesure.

## Indice (à lire après une première tentative)

Les métriques Web Vitals ne se déduisent pas de l’exécution des tests unitaires.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/27 - Performance et accessibilite/Corriges/Corrige 06 - Conduire une recette performance et accessibilité|Ouvrir le corrigé du TP 06]]
