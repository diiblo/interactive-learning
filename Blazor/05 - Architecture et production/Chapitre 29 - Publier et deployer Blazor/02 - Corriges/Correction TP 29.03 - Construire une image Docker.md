---
type: correction
parcours: blazor
lot: 10
chapitre: 29
numero: "29.03"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 29.03 — Construire une image Docker

## Démarche et solution de référence

Utiliser `90 - Ressources/Fichiers-exemples/Lot-10/Deploiement/Dockerfile` comme **point de départ**. Renommer `BlazorLab` si le projet réel diffère. `docker build -t blazorlab:local .` puis `docker run --rm -p 8080:8080 --name blazorlab blazorlab:local`. Un projet avec sous-projet `.Client` doit copier/restaurer ce projet aussi. Si le conteneur échoue, consulter `docker logs blazorlab`; ne pas affirmer que l'image fonctionne sans la construire.

## Critère de validation

Une capture de `docker ps` pendant l’exécution et les deux réponses HTTP prouvent la recette locale.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/01 - Ateliers/TP 29.03 - Construire une image Docker|Retour au TP]] · [[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
