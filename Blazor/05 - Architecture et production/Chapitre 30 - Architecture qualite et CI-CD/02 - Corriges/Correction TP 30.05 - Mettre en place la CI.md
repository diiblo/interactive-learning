---
type: correction
parcours: blazor
lot: 10
chapitre: 30
numero: "30.05"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 30.05 — Mettre en place la CI

## Démarche et solution de référence

Copier `90 - Ressources/Fichiers-exemples/Lot-10/CI/ci.yml` vers `.github/workflows/ci.yml`. Vérifier présence de solution/projets au bon emplacement, `dotnet test -c Release --no-build` après le build, et non-dépendance à la base de production. En cas de dépôt GitHub connecté, ouvrir une pull request et conserver le statut réellement observé ; sans accès, marquer « workflow non exécuté en ligne ». Aucun secret de publication n’est nécessaire pour la CI.

## Critère de validation

Un YAML cohérent et un contrôle local précèdent la démonstration du workflow GitHub.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/01 - Ateliers/TP 30.05 - Mettre en place la CI|Retour au TP]] · [[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
