---
title: "SSIS — Learning by Doing : Accueil"
type: accueil
parcours: ssis-lbd
tags: [ssis, accueil, learning-by-doing]
---

# SSIS — Learning by Doing

> [!info] Version pédagogique : Lot 1 · 21 octobre 2026
> **Chapitres livrés : 01 à 03 sur 30 prévus.** Ce ZIP est autonome pour son lot. Les prochains ZIP reprendront ces chapitres et ajouteront les suivants, avec une progression cumulative.

Tu vas apprendre à construire des solutions d'intégration de données avec **Microsoft SQL Server Integration Services**. Le parcours se base sur les principes *Learning by Doing* : une notion expliquée, une démonstration, des ateliers progressifs, des indices et des corrigés réellement propres à chaque mission.

## Commencer le lot 1

1. [[Chapitre 01 - Comprendre ETL et SSIS|Chapitre 01 — Comprendre ETL et SSIS]] : repères et premier raisonnement ETL.
2. [[01 - Cartographie d'un pipeline|Jalon 01 — Cartographie du pipeline]] : dessiner le flux et ses contrôles.
3. [[Chapitre 02 - Installer et préparer son environnement|Chapitre 02 — Environnement de travail]] : installer les bons composants et restaurer AdventureWorksDW2025.
4. [[Chapitre 03 - Créer et organiser son premier projet SSIS|Chapitre 03 — Premier projet SSIS]] : créer un vrai package dans Visual Studio.
5. [[02 - Squelette du projet SSIS|Jalon 02 — Projet SSIS réouvrable]] : livrer le squelette, sans transférer de données.

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire détaillé]] · [[01 - Tableau de bord|Tableau de bord]] · [[00 - Programme complet des 30 chapitres|Programme complet]] · [[00 - Guide du laboratoire SSIS|Guide du laboratoire]] · [[Sources et références|Sources officielles et bibliographie]].

## Ce que contient ce ZIP

| Ressource | Quantité | Utilisation |
|---|---:|---|
| Cours progressifs | 3 | Explications + manipulations |
| Ateliers individuels corrigés | 18 | Six par chapitre, corrigés repliables |
| Étapes obligatoires du fil rouge | 2 | Cartographie et squelette du projet |
| Projet facultatif | 1 | Audit du poste de développement |
| Scripts SQL en lecture seule | 3 | Diagnostic et découverte AdventureWorksDW2025 |
| Notes de suivi | 1 | Progression DataviewJS |

## Prérequis et règles de sécurité

L'environnement cible est un PC ou une machine virtuelle **Windows**, SQL Server 2025 Developer avec Integration Services, SSMS, Visual Studio + extension SSIS Projects et la sauvegarde **AdventureWorksDW2025**. Les données officielles doivent être téléchargées depuis Microsoft ; elles ne sont pas reproduites artificiellement.

> [!warning] Pas de package ETL « prêt à l'emploi » fictif
> Les fichiers `.dtsx` et `.dtproj` ne sont **pas** générés à la main dans l'archive. Tu les créeras dans Visual Studio pour éviter les incompatibilités. Ce premier lot s'arrête à la **création et à la vérification du projet**. Le vrai chargement de données commencera au **chapitre 04**.

Les chapitres suivants seront conçus sur le projet créé ici, sans supposer qu'un package vide équivaut à un ETL opérationnel.
