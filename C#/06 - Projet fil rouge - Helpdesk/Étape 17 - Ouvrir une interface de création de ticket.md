---
title: "Étape 17 — Ouvrir une interface de création de ticket"
type: jalon
parcours: csharp-applications-v1
ordre: 17
debloque_apres: 26
obligatoire: true
tags: [csharp, fil-rouge]
---
# Étape 17 — Ouvrir une interface de création de ticket

**À réaliser après :** [[Chapitre 26 - Gérer les actions et la navigation dans Windows Forms]]. **Projet :** suite de l’Helpdesk des parties 1 à 3. **Livrable :** un résultat utilisable, pas seulement un code qui compile.

## Objectif

Ajouter à la solution Helpdesk une interface de bureau pour saisir et valider les sujets.

## Cahier des charges

1. Crée un projet WinForms séparé qui référence la bibliothèque métier.
2. Ajoute un formulaire principal affichant le nombre de tickets en mémoire.
3. Ouvre un dialogue modal de création avec Valider et Annuler.
4. Ne modifie la collection métier qu’en cas de validation, après contrôle du sujet.

## Tests de recette

- **Cas nominal :** Sujet blanc refusé, Annuler sans effet, Valider ajoute un ticket.
- **Cas limite :** aucune donnée ou saisie invalide ne doit produire de résultat mensonger.
- **Erreur :** explique comment l'application réagit lorsque le fichier, le serveur ou la saisie manque.
- **Défense des prérequis :** n'introduis pas de mécanisme des chapitres ultérieurs pour réaliser ce jalon.

> [!tip]- Rappel
> Repars des démonstrations du chapitre 26, puis intègre seulement les composants dont ton Helpdesk a besoin. Garde les règles métier dans la bibliothèque existante.

## Validation de l’étape

- [ ] J'ai produit la fonctionnalité, vérifié les trois cas et documenté le résultat. #suivi-csharp-apps-v1

[[00 - Guide du fil rouge Helpdesk - Applications professionnelles|Guide du fil rouge]] · [[00 - Sommaire des applications professionnelles|Sommaire]]
