---
title: "Projet 12 — Journal des interventions sur disque"
type: consolidation
parcours: csharp-applications-v1
ordre: 12
debloque_apres: 22
obligatoire: false
tags: [csharp, projet-facultatif]
---
# Projet 12 — Journal des interventions sur disque

**Débloqué après :** [[Chapitre 22 - Lire et écrire des fichiers sans perdre de données]]. **Durée indicative :** 45 à 90 minutes. Facultatif : ne bloque pas la progression obligatoire.

## Mission

Construire un journal texte avec `Path.Combine`, `WriteAllText` et `AppendAllText`.

## Travail attendu

1. Initialise un fichier `interventions.txt` avec la ligne `INC-01 | Ouvert`.
2. Ajoute `INC-02 | Clos` sans effacer le premier ticket.
3. Relis le fichier et affiche son texte.
4. Gère le cas d’un chemin inaccessible avec un message compréhensible.

## Recette

**Résultat minimal :** Deux interventions dans le bon ordre, sans suppression d’un fichier voisin.

Vérifie le scénario nominal, un scénario limite et un état d'erreur pertinent. Documente le nom des fichiers ou l'interface utilisés ; ne réutilise pas une API d'un chapitre ultérieur.

> [!tip]- Piste de départ
> Réutilise les exemples exécutables du chapitre 22, puis change le scénario métier sans introduire de nouveau framework.

## Validation facultative

- [ ] J'ai livré un programme fonctionnel, testé les cas demandés et expliqué mes choix. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
