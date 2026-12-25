---
type: correction
parcours: blazor
lot: 10
chapitre: 29
numero: "29.02"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 29.02 — Créer une sonde de vie

## Démarche et solution de référence

Dans le projet serveur : `builder.Services.AddHealthChecks();` avant `Build`, puis `app.MapHealthChecks("/health/live");` avant `Run`. Vérifier avec navigateur ou `curl -i http://localhost:<port>/health/live` en remplaçant le port affiché. Si le résultat est 200, il ne certifie que le démarrage HTTP ; une sonde SQL doit être conçue séparément, avec visibilité limitée.

## Critère de validation

La réponse HTTP locale est observable et le cours précise qu’une sonde simple ne valide pas SQL Server.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/01 - Ateliers/TP 29.02 - Créer une sonde de vie|Retour au TP]] · [[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
