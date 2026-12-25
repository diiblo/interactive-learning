---
title: "Étape 19 — Préparer une livraison vérifiable du Helpdesk"
type: jalon
parcours: csharp-applications-v1
ordre: 19
debloque_apres: 31
obligatoire: true
tags: [csharp, fil-rouge]
---
# Étape 19 — Préparer une livraison vérifiable du Helpdesk

**À réaliser après :** [[Chapitre 31 - Compiler, tester, publier et distribuer une application]]. **Projet :** suite de l’Helpdesk des parties 1 à 3. **Livrable :** un résultat utilisable, pas seulement un code qui compile.

## Objectif

Fournir une version Windows testable du Helpdesk avec un protocole de recette.

## Cahier des charges

1. Compile la bibliothèque métier, la console de vérification et WinForms en mode Release.
2. Exécute au moins trois vérifications métier déterministes.
3. Publie l’application Windows en `win-x64` ; précise la dépendance au runtime.
4. Ajoute une notice de configuration SQL et un test d’ouverture de l’application.

## Tests de recette

- **Cas nominal :** Une publication lancée sur un Windows compatible et une recette signée par les résultats.
- **Cas limite :** aucune donnée ou saisie invalide ne doit produire de résultat mensonger.
- **Erreur :** explique comment l'application réagit lorsque le fichier, le serveur ou la saisie manque.
- **Défense des prérequis :** n'introduis pas de mécanisme des chapitres ultérieurs pour réaliser ce jalon.

> [!tip]- Rappel
> Repars des démonstrations du chapitre 31, puis intègre seulement les composants dont ton Helpdesk a besoin. Garde les règles métier dans la bibliothèque existante.

## Validation de l’étape

- [ ] J'ai produit la fonctionnalité, vérifié les trois cas et documenté le résultat. #suivi-csharp-apps-v1

[[00 - Guide du fil rouge Helpdesk - Applications professionnelles|Guide du fil rouge]] · [[00 - Sommaire des applications professionnelles|Sommaire]]
