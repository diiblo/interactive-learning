# TP 04 — Rendre la navigation et les formulaires accessibles

**Chapitre :** 27 · **Difficulté :** Intermédiaire · **Durée indicative :** 35 à 53 minutes

## Situation

Une interface utilisable à la souris peut devenir impraticable au clavier.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/27 - Performance et accessibilite/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/27 - Performance et accessibilite/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Vérifie le `<main id="contenu">` et son lien d’évitement.
2. Associe explicitement le label « Nouvelle tâche » à son champ.
3. Lors d’une saisie vide, affiche une erreur avec `role="alert"` et `aria-invalid`.
4. Teste Tab, Entrée, focus visible et message d’erreur dans le navigateur.

## Critères de réussite

- [ ] Focus visible sur les contrôles.
- [ ] Erreur liée au champ et annoncée.
- [ ] Aucun clic de souris obligatoire.

## Indice (à lire après une première tentative)

Un simple placeholder ne remplace pas un `<label>` ; `aria-invalid` doit refléter l’état réel.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/27 - Performance et accessibilite/Corriges/Corrige 04 - Rendre la navigation et les formulaires accessibles|Ouvrir le corrigé du TP 04]]
