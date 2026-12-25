---
type: correction
parcours: blazor
lot: 10
chapitre: 29
numero: "29.05"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 29.05 — Établir un plan Azure sans dépense

## Démarche et solution de référence

Proposition : GitHub Actions vérifie le code → package versionné → App Service .NET 10 ; App Service récupère secrets via paramètres ou identité managée → accès DB restreint. Authentification GitHub/Azure en OIDC plutôt qu'une clé longue durée si possible. Documenter plan tarifaire, région, sauvegarde, certificat et logs ; ne jamais afficher de credentials dans le document. Le TP n’exige aucun achat ni la création effective du service.

## Critère de validation

Le plan comporte un diagramme d’accès et une liste d’actions à exécuter seulement après validation budgétaire.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/01 - Ateliers/TP 29.05 - Établir un plan Azure sans dépense|Retour au TP]] · [[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
