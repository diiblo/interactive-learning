---
type: correction
parcours: blazor
lot: 9
chapitre: 27
numero: "27.01"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 27.01 — Installer le projet bUnit

## Démarche de référence

Installer `bunit.template`, créer `dotnet new bunit --framework xunit -o BlazorLab.Tests`, ajouter référence au bon `.csproj`, aligner net10.0. Modifier les chemins selon la solution. Ne pas inventer un résultat vert.

## Vérification attendue

Le projet apparaît dans la solution et `dotnet test` exécute les tests sans dépendre de SQL Server.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Un test bUnit valide un comportement de composant ; il ne remplace pas une recette API ou navigateur.

[[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.01 - Installer le projet bUnit|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
