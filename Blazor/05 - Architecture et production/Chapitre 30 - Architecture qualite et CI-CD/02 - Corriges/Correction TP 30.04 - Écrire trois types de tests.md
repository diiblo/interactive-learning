---
type: correction
parcours: blazor
lot: 10
chapitre: 30
numero: "30.04"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 30.04 — Écrire trois types de tests

## Démarche et solution de référence

Exemples : `CanComplete` refuse une tâche déjà clôturée ; bUnit instancie un composant `<SaveButton>` et vérifie un clic ; deux comptes A/B sont préparés en test d’intégration pour demander `GET /api/tasks/{idDeB}` et attendre 403 ou 404 selon politique. Le test bUnit seul ne prouve pas la sécurité de l’API. Utiliser une base éphémère ; relever les résultats de commandes effectivement exécutées.

## Critère de validation

Chaque test contient une assertion claire et distingue exécution réelle et scénario manuel.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/01 - Ateliers/TP 30.04 - Écrire trois types de tests|Retour au TP]] · [[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
