---
type: correction
parcours: blazor
lot: 10
chapitre: 30
numero: "30.02"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 30.02 — Écrire une ADR

## Démarche et solution de référence

ADR de référence : « Décision : Interactive Server pour V1. Contexte : traitements et EF Core uniquement côté serveur, équipe petite, aucune exigence hors ligne. Alternatives : WebAssembly+API, SSR. Avantages : pas d’exposition du code serveur ; limites : circuit dépendant du réseau, besoin de surveiller ressources serveur. Révision si offline requis. » Chaque option peut être valide si son coût et ses risques sont expliqués.

## Critère de validation

Une autre personne peut comprendre la décision et les conséquences sans t’interroger.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/01 - Ateliers/TP 30.02 - Écrire une ADR|Retour au TP]] · [[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
