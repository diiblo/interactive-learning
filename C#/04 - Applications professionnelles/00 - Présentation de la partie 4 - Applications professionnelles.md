---
title: "C# — Applications professionnelles | Partie 4"
type: accueil
tags: [csharp, apprentissage, applications-professionnelles]
---
# C# — Applications professionnelles

**Partie 4 du parcours Learning by Doing · .NET 10 / C# 14 · Chapitres 22 à 32**

Tu as déjà étudié les fondamentaux (01–09), les collections et l'algorithmique (10–14), puis la programmation orientée objet (15–21). Tu sais construire une bibliothèque métier, des objets, des collections et des vérifications simples. Cette dernière partie transforme ton Helpdesk en **application professionnelle** : stockage, interface Windows, asynchronisme, SQL Server et distribution.

> [!important] Ce cours n'est pas une compilation de snippets
> Pour chaque chapitre : lis les explications, **exécute le laboratoire dans le projet indiqué**, fais les trois ateliers, compare leurs résultats et résous les cas limites. Les corrigés sont repliés pour préserver l'apprentissage actif.

## Accéder au cours

- **[[00 - Sommaire des applications professionnelles|Sommaire complet des onze chapitres, projets et jalons]]**.
- **[[01 - Tableau de bord|Progression DataviewJS]]** — 11 chapitres, 4 jalons et 1 projet final obligatoires ; 5 projets facultatifs affichés à part.
- **[[00 - Guide des laboratoires - Applications professionnelles|Installer et exécuter les laboratoires]]** — projets console, WinForms Windows et script SQL dédié.
- **[[Carte des prérequis des applications professionnelles|Prérequis par chapitre]]**, [[Mémento des applications professionnelles|mémento]] et [[Références Microsoft Learn|références officielles]].

## Avant de commencer

- SDK **.NET 10** pour les programmes C# 14 ; lance `dotnet --version` dans un terminal.
- Les chapitres **22–24 et 27** utilisent une console, utilisable sur Windows, macOS ou Linux.
- Les chapitres **25–26 et 29** utilisent **Windows Forms**, exécutable **sur Windows**.
- Le chapitre **28** requiert une instance **SQL Server de développement**, SSMS ou un outil équivalent, et un accès NuGet pour `Microsoft.Data.SqlClient`.
- Le code du laboratoire SQL crée uniquement la base de démonstration `LBD_Helpdesk`, jamais une base d'entreprise. N'inscris pas d'identifiants personnels dans les exercices.

## Continuer le projet Helpdesk

Les étapes 01–15 sont disponibles dans le même dossier de fil rouge, avant les étapes 16–19. Continue avec la [[00 - Guide du fil rouge Helpdesk - Applications professionnelles|présentation des étapes 16–19]], dans cet ordre, puis réalise le [[Projet final - Gestionnaire de tickets Helpdesk|projet final]]. Les travaux facultatifs se trouvent dans [[00 - Guide des projets facultatifs - Applications professionnelles|les projets de consolidation]].

> [!info] Pour Obsidian
> Active le plugin **Dataview**, puis **Enable JavaScript Queries**, si tu souhaites le suivi dynamique. Les signes d'affectation et de comparaison C# sont présentés dans du `code inline` ou des blocs de code afin de limiter les conflits de parsing avec les plugins.

**Premier chapitre :** [[Chapitre 22 - Lire et écrire des fichiers sans perdre de données]].
