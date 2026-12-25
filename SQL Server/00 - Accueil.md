---
title: "SQL Server — Learning by Doing"
type: accueil
parcours: sql-server-lbd
tags: [sql-server, adventureworks2025, learning-by-doing]
---

# SQL Server — Learning by Doing

**V12 cumulative — formation complète : chapitres 01 à 32.** Interroge AdventureWorks2025 en lecture seule, puis construis et exploite un laboratoire professionnel séparé dans `LBD_GestionCommerciale`.

> [!abstract] Parcours complet
> **32 chapitres**, **234 ateliers corrigés** (202 anciens + 32 nouveaux), **24 jalons du fil rouge obligatoires**, **12 projets de consolidation facultatifs**, **un projet final obligatoire** et **83 scripts SQL**. Cinq sommaires, un seul accueil et un tableau de bord général.

## Sommaire général

| Partie | Chapitres | Sommaire | Savoir-faire |
|---|---:|---|---|
| Fondamentaux | 01–08 | [[00 - Sommaire des fondamentaux]] | Sélection, filtres, calculs, agrégations |
| Relations et analyse | 09–15 | [[00 - Sommaire des relations et analyses]] | Jointures, sous-requêtes, CTE, fenêtres |
| Modélisation et données | 16–21 | [[00 - Sommaire de la modélisation et des manipulations]] | Modèle, contraintes, DML, transactions |
| Programmation T-SQL | 22–28 | [[00 - Sommaire de la programmation T-SQL]] | Variables, procédures, fonctions, triggers, SQL dynamique |
| **Pratiques professionnelles** | **29–32** | [[00 - Sommaire des pratiques professionnelles]] | **Tables temporaires, optimisation, permissions, import et exploitation** |

[[01 - Tableau de bord|Tableau de bord global DataviewJS]] · [[Méthode de travail et validation|Méthode]] · [[Sources et documentation SQL Server|Références]]

## Dernière partie — étapes dans l'ordre

- [[Chapitre 29 - Travailler avec des tables temporaires et des variables table|29 — Tables temporaires]], puis [[Étape 21 - Consolider un rapport de commandes en plusieurs phases|jalon 21]].
- [[Chapitre 30 - Mesurer et optimiser les requêtes|30 — Mesurer les performances]], puis [[Étape 22 - Mesurer les recherches du catalogue|jalon 22]].
- [[Chapitre 31 - Protéger les données par les rôles et permissions|31 — Permissions]], puis [[Étape 23 - Publier un accès de lecture minimale|jalon 23]].
- [[Chapitre 32 - Importer exporter sauvegarder et surveiller|32 — Import/export et exploitation]], puis [[Étape 24 - Préparer une livraison et contrôler un import|jalon 24]].
- [[Projet final - Livrer une solution SQL Server professionnelle|Projet final obligatoire]] après les 32 chapitres et les 24 jalons.

Les [[Projet 10 - Tableau de bord en plusieurs étapes|projets 10]], [[Projet 11 - Diagnostic de performance documenté|11]] et [[Projet 12 - Recette des droits de consultation|12]] sont facultatifs ; les neuf projets des parties précédentes sont toujours présents.

## Règles d'utilisation des bases

| Base | Rôle | Scripts |
|---|---|---|
| `AdventureWorks2025` | Données d'exemple Microsoft, **lecture seule** | **01–30** |
| `LBD_GestionCommerciale` | Manipulations et objets d'essai isolés | **31–83** |

**Préparation du laboratoire :** exécute dans l'ordre les scripts `31`, `32`, `33` si tu n'as pas encore la base et ses données. Vérifie les numéros de commandes existants : les `IDENTITY` ne sont jamais des valeurs à deviner.

> [!warning] Effets et permissions
> Les scripts `37` et `40` réinitialisent des tables d'exercice ciblées ; `42` modifie une colonne du laboratoire. Les scripts `68–71` utilisent des temporaires ; `72–75` créent une table/index de performance de test ; `76–79` créent des utilisateurs **sans login** et des rôles dans la base d'exercice ; `80–82` installent des tables et une vue d'import ; `83` crée une vue et une procédure de lecture. Consulte [[Laboratoires professionnels - Temporaire performance droits et exploitation|le guide des nouveaux laboratoires]] avant chaque exécution. **N'exécute jamais ces manipulations dans AdventureWorks2025.**

## Installer et suivre ton parcours

1. Décompresse ce dossier dans un **nouvel emplacement** de ton vault Obsidian.
2. Ouvre le sommaire de la partie que tu souhaites étudier ; les liens relient aussi les jalons et le projet final.
3. Après chaque leçon, exécute ses exercices, vérifie les résultats et coche **une seule validation par note**.
4. Active Dataview et son exécution JavaScript pour voir le suivi global. Les ateliers individuels ne sont pas décomptés dans le pourcentage ; les projets facultatifs sont suivis à part.

> [!warning] Ne pas écraser tes validations
> Une nouvelle archive cumulative contient des notes aux cases non cochées. Si tu as déjà progressé dans une version précédente, **sauvegarde tes notes et reporte tes validations** avant remplacement.

> [!important] Portée des tests
> Nous avons vérifié structure, liens, codes de validation, résultats déterministes accessibles sans moteur et calcul du tableau de bord par simulation. **Les nouveaux scripts et procédures n'ont pas été exécutés sur une instance SQL Server 2025.** Les plans d'exécution, les permissions de l'environnement et les opérations de sauvegarde ne peuvent pas être certifiés ici. Une recette SSMS reste nécessaire avant publication en classe.

[[Chapitre 01 - Découvrir SQL Server et installer AdventureWorks2025|Démarrer au chapitre 01]] · [[Chapitre 29 - Travailler avec des tables temporaires et des variables table|Dernière partie]] · [[Projet final - Livrer une solution SQL Server professionnelle|Projet final]] · [[01 - Tableau de bord|Progression]]
