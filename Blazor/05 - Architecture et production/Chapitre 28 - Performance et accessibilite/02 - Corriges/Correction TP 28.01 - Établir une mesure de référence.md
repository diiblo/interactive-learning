---
type: correction
parcours: blazor
lot: 10
chapitre: 28
numero: "28.01"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 28.01 — Établir une mesure de référence

## Démarche et solution de référence

Une solution minimale pour le jeu d’essai est `Enumerable.Range(1, 2000).Select(i => new Entry(i, $"Ligne {i}")).ToList()` où `Entry` est un record `(int Id, string Name)`. Énumère les lignes dans un `@foreach` avec une clé `@key`. Ouvre **Performance** du navigateur, conserve une capture et les trois résultats observés. Mesure aussi le nombre de nœuds DOM : ne compare pas le nombre de lignes en base avec le nombre affiché. L’effet dépend de ta machine ; aucune durée n'est universelle.

## Critère de validation

Une note `mesures-avant.md` indique protocole, conditions et trois mesures effectives ; le tableau affiche bien 2 000 entrées.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/01 - Ateliers/TP 28.01 - Établir une mesure de référence|Retour au TP]] · [[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
