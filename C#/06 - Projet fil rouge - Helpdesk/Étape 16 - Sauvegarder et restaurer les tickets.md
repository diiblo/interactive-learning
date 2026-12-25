---
title: "Étape 16 — Sauvegarder et restaurer les tickets"
type: jalon
parcours: csharp-applications-v1
ordre: 16
debloque_apres: 23
obligatoire: true
tags: [csharp, fil-rouge]
---
# Étape 16 — Sauvegarder et restaurer les tickets

**À réaliser après :** [[Chapitre 23 - Enregistrer et relire des objets au format JSON]]. **Projet :** suite de l’Helpdesk des parties 1 à 3. **Livrable :** un résultat utilisable, pas seulement un code qui compile.

## Objectif

Faire survivre le coeur métier du Helpdesk à l’arrêt d’une console.

## Cahier des charges

1. À partir des objets de ticket de la partie 3, crée des `TicketDto` pour la persistance.
2. Exporte exactement deux tickets dans un fichier JSON sous `donnees`.
3. Relance le programme et relis le fichier sans recréer les données si la sauvegarde existe.
4. En cas de JSON invalide, affiche un message et préserve le fichier original.

## Tests de recette

- **Cas nominal :** Deux références récupérées à l’identique après redémarrage.
- **Cas limite :** aucune donnée ou saisie invalide ne doit produire de résultat mensonger.
- **Erreur :** explique comment l'application réagit lorsque le fichier, le serveur ou la saisie manque.
- **Défense des prérequis :** n'introduis pas de mécanisme des chapitres ultérieurs pour réaliser ce jalon.

> [!tip]- Rappel
> Repars des démonstrations du chapitre 23, puis intègre seulement les composants dont ton Helpdesk a besoin. Garde les règles métier dans la bibliothèque existante.

## Validation de l’étape

- [ ] J'ai produit la fonctionnalité, vérifié les trois cas et documenté le résultat. #suivi-csharp-apps-v1

[[00 - Guide du fil rouge Helpdesk - Applications professionnelles|Guide du fil rouge]] · [[00 - Sommaire des applications professionnelles|Sommaire]]
