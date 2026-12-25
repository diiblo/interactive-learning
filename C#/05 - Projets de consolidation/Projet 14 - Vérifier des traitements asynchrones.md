---
title: "Projet 14 — Vérifier des traitements asynchrones"
type: consolidation
parcours: csharp-applications-v1
ordre: 14
debloque_apres: 27
obligatoire: false
tags: [csharp, projet-facultatif]
---
# Projet 14 — Vérifier des traitements asynchrones

**Débloqué après :** [[Chapitre 27 - Exécuter des traitements asynchrones et des requêtes HTTP]]. **Durée indicative :** 45 à 90 minutes. Facultatif : ne bloque pas la progression obligatoire.

## Mission

Simuler une collecte Helpdesk annulable et comparer les états réussite / annulation.

## Travail attendu

1. Crée une méthode `CollecterAsync` qui attend 300 ms.
2. Affiche les états `En cours` puis `Terminé` lorsque la tâche s’achève.
3. Ajoute un `CancellationToken` pour demander l’arrêt après 50 ms.
4. Distingue l’annulation d’une autre exception.

## Recette

**Résultat minimal :** En mode normal : `Terminé` ; avec annulation : `Annulé`.

Vérifie le scénario nominal, un scénario limite et un état d'erreur pertinent. Documente le nom des fichiers ou l'interface utilisés ; ne réutilise pas une API d'un chapitre ultérieur.

> [!tip]- Piste de départ
> Réutilise les exemples exécutables du chapitre 27, puis change le scénario métier sans introduire de nouveau framework.

## Validation facultative

- [ ] J'ai livré un programme fonctionnel, testé les cas demandés et expliqué mes choix. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
