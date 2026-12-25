---
title: "Projet 15 — Administrer une liste de tickets sous Windows"
type: consolidation
parcours: csharp-applications-v1
ordre: 15
debloque_apres: 29
obligatoire: false
tags: [csharp, projet-facultatif]
---
# Projet 15 — Administrer une liste de tickets sous Windows

**Débloqué après :** [[Chapitre 29 - Afficher et actualiser les données dans DataGridView]]. **Durée indicative :** 45 à 90 minutes. Facultatif : ne bloque pas la progression obligatoire.

## Mission

Concevoir une fenêtre avec DataGridView et trois opérations en mémoire.

## Travail attendu

1. Charge trois tickets dans une `BindingList<TicketLigne>`.
2. Affiche le sujet sélectionné par un bouton `Détails`.
3. Ferme le ticket choisi et actualise la grille.
4. Empêche toute suppression ou modification automatique de la base SQL Server.

## Recette

**Résultat minimal :** Trois lignes initiales, sélection lisible, clôture visible après actualisation.

Vérifie le scénario nominal, un scénario limite et un état d'erreur pertinent. Documente le nom des fichiers ou l'interface utilisés ; ne réutilise pas une API d'un chapitre ultérieur.

> [!tip]- Piste de départ
> Réutilise les exemples exécutables du chapitre 29, puis change le scénario métier sans introduire de nouveau framework.

## Validation facultative

- [ ] J'ai livré un programme fonctionnel, testé les cas demandés et expliqué mes choix. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
