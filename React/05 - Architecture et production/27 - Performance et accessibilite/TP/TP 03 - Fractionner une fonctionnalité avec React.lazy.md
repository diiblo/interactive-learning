# TP 03 — Fractionner une fonctionnalité avec React.lazy

**Chapitre :** 27 · **Difficulté :** Intermédiaire · **Durée indicative :** 30 à 46 minutes

## Situation

Les statistiques sont secondaires au premier affichage de la liste, leur module peut être chargé séparément.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/27 - Performance et accessibilite/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/27 - Performance et accessibilite/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Déplace les statistiques vers `TaskStats.tsx`.
2. Utilise `lazy(() => import(...))` dans `TaskBoard`.
3. Ajoute `Suspense` avec un fallback ayant `role="status"`.
4. Teste le fonctionnement après `npm run build` et analyse les chunks générés.

## Critères de réussite

- [ ] Le module est importé dynamiquement.
- [ ] Un état d’attente accessible existe.
- [ ] Aucune erreur de chargement en production.

## Indice (à lire après une première tentative)

Le `lazy` doit être déclaré au niveau du module, et non à chaque rendu du composant.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/27 - Performance et accessibilite/Corriges/Corrige 03 - Fractionner une fonctionnalité avec React.lazy|Ouvrir le corrigé du TP 03]]
