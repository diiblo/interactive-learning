# TP 02 — Stabiliser les callbacks et les listes

**Chapitre :** 27 · **Difficulté :** Application · **Durée indicative :** 25 à 39 minutes

## Situation

Dans une liste de centaines de lignes, changer une tâche ne devrait pas imposer un travail coûteux aux autres cartes.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/27 - Performance et accessibilite/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/27 - Performance et accessibilite/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Inspecte `TaskItem` et son `memo`.
2. Stabilise `onToggle` avec `useCallback` et la forme fonctionnelle de `setTasks`.
3. Modifie **seulement** l’objet de la tâche concernée.
4. Observe dans React DevTools les rendus avant/après, sans prétendre qu’ils disparaissent tous.

## Critères de réussite

- [ ] Fonction de rappel stable entre rendus.
- [ ] Identité conservée pour les objets non modifiés.
- [ ] Comportement du clic intact.

## Indice (à lire après une première tentative)

Ne dépends pas de `tasks` dans le callback : utilise `setTasks(current => ...)`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/27 - Performance et accessibilite/Corriges/Corrige 02 - Stabiliser les callbacks et les listes|Ouvrir le corrigé du TP 02]]
