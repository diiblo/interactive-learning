---
title: "Étape 18 — Charger des tickets SQL dans une grille"
type: jalon
parcours: csharp-applications-v1
ordre: 18
debloque_apres: 29
obligatoire: true
tags: [csharp, fil-rouge]
---
# Étape 18 — Charger des tickets SQL dans une grille

**À réaliser après :** [[Chapitre 29 - Afficher et actualiser les données dans DataGridView]]. **Projet :** suite de l’Helpdesk des parties 1 à 3. **Livrable :** un résultat utilisable, pas seulement un code qui compile.

## Objectif

Afficher une liste de tickets lus via un dépôt ADO.NET dans une grille WinForms.

## Cahier des charges

1. Initialise la base de labo dédiée `LBD_Helpdesk` avec le script fourni.
2. Écris un dépôt qui retourne des tickets sans exposer les objets SQL à la fenêtre.
3. Charge les tickets en mémoire dans `BindingList<TicketLigne>`.
4. Affiche le détail de la ligne sélectionnée, sans écrire en base par simple sélection.

## Tests de recette

- **Cas nominal :** Les lignes SQL attendues apparaissent ; pas de requête SQL concaténée.
- **Cas limite :** aucune donnée ou saisie invalide ne doit produire de résultat mensonger.
- **Erreur :** explique comment l'application réagit lorsque le fichier, le serveur ou la saisie manque.
- **Défense des prérequis :** n'introduis pas de mécanisme des chapitres ultérieurs pour réaliser ce jalon.

> [!tip]- Rappel
> Repars des démonstrations du chapitre 29, puis intègre seulement les composants dont ton Helpdesk a besoin. Garde les règles métier dans la bibliothèque existante.

## Validation de l’étape

- [ ] J'ai produit la fonctionnalité, vérifié les trois cas et documenté le résultat. #suivi-csharp-apps-v1

[[00 - Guide du fil rouge Helpdesk - Applications professionnelles|Guide du fil rouge]] · [[00 - Sommaire des applications professionnelles|Sommaire]]
