---
type: correction
parcours: blazor
lot: 10
chapitre: 28
numero: "28.04"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 28.04 — Éviter un rendu ou un appel inutile

## Démarche et solution de référence

La variante la plus simple et facile à tester est un champ lié à `filter.Term` et un `<button type="submit">Rechercher</button>` dans un `EditForm`. L’appel à `TaskService.SearchAsync` n’a lieu que dans `OnValidSubmit`. Pour la version debounce, l’annulation `CancellationTokenSource` et le nettoyage à la destruction du composant sont indispensables : ce n’est pas une boucle `Task.Delay` sans contrôle. Démontrer par logs le nombre d’appels avant/après.

## Critère de validation

Cinq caractères saisis sans lancer la recherche ne déclenchent pas cinq requêtes dans la solution retenue.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/01 - Ateliers/TP 28.04 - Éviter un rendu ou un appel inutile|Retour au TP]] · [[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
