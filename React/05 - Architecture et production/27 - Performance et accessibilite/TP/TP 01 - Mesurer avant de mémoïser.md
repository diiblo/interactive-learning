# TP 01 — Mesurer avant de mémoïser

**Chapitre :** 27 · **Difficulté :** Application · **Durée indicative :** 20 à 32 minutes

## Situation

Une équipe veut entourer chaque composant de `memo` sans savoir si c’est utile.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/27 - Performance et accessibilite/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/27 - Performance et accessibilite/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Identifie le calcul `filterTasks(tasks, query)` du tableau.
2. Mesure son coût avec un jeu de données important et les outils de performance du navigateur.
3. Compare la version directe et `useMemo` sans changer le comportement.
4. Rédige une conclusion chiffrée et indique quand la mémoïsation est inutile.

## Critères de réussite

- [ ] Résultats avant/après notés sur le même environnement.
- [ ] Aucune mutation et aucun écart fonctionnel.
- [ ] La décision d’optimisation est argumentée.

## Indice (à lire après une première tentative)

Une liste de trois tâches n’est probablement pas un problème. Crée au moins 5 000 lignes pour observer une différence mesurable.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/27 - Performance et accessibilite/Corriges/Corrige 01 - Mesurer avant de mémoïser|Ouvrir le corrigé du TP 01]]
