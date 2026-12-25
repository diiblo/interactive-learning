---
title: "Projet 13 — Importer et exporter un carnet de tickets"
type: consolidation
parcours: csharp-applications-v1
ordre: 13
debloque_apres: 23
obligatoire: false
tags: [csharp, projet-facultatif]
---
# Projet 13 — Importer et exporter un carnet de tickets

**Débloqué après :** [[Chapitre 23 - Enregistrer et relire des objets au format JSON]]. **Durée indicative :** 45 à 90 minutes. Facultatif : ne bloque pas la progression obligatoire.

## Mission

Sauvegarder trois `TicketDto` en JSON puis restaurer le contenu pour en calculer le nombre.

## Travail attendu

1. Crée une collection de trois tickets dont un clos.
2. Enregistre un JSON indenté dans le dossier du programme.
3. Relis et affiche le nombre total et le nombre de tickets clos.
4. Prévois un message spécifique pour fichier absent ou JSON invalide.

## Recette

**Résultat minimal :** Trois tickets relus et un ticket clos ; aucun plantage sur une sauvegarde absente.

Vérifie le scénario nominal, un scénario limite et un état d'erreur pertinent. Documente le nom des fichiers ou l'interface utilisés ; ne réutilise pas une API d'un chapitre ultérieur.

> [!tip]- Piste de départ
> Réutilise les exemples exécutables du chapitre 23, puis change le scénario métier sans introduire de nouveau framework.

## Validation facultative

- [ ] J'ai livré un programme fonctionnel, testé les cas demandés et expliqué mes choix. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
