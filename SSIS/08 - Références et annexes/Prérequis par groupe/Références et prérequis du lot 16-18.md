---
title: "Références et prérequis - 16-18"
formation: SSIS
suivi_parcours: ssis-v3
type: references
tags: [ssis, references]
---

# Références et prérequis — chapitres 16 à 18

## Sources Microsoft Learn

- [Precedence Constraints](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/precedence-constraints) — succès, échec et expressions.
- [Expression Task](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/expression-task) — affectations de variables.
- [Foreach Loop Container](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/foreach-loop-container) — énumération de fichiers et mappage des variables.
- [Sequence Container](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/sequence-container) — regroupement des tâches.
- [Execute SQL Task](https://learn.microsoft.com/en-us/sql/integration-services/control-flow/execute-sql-task) — paramètres positionnels selon le fournisseur.
- [Row Count Transformation](https://learn.microsoft.com/en-us/sql/integration-services/data-flow/transformations/row-count-transformation) — variable compteur.
- [Variables in SSIS](https://learn.microsoft.com/en-us/sql/integration-services/integration-services-ssis-variables) — portée des variables.

**Origine du contenu :** les manipulations sont des exercices originaux organisés selon le plan SSIS existant. Les deux PDF annexes de la formation traitent du SQL/MySQL et de VB.NET, pas de l'interface SSDT des conteneurs SSIS.

## Prérequis matériels et logiques

- Windows avec Visual Studio et extension **SQL Server Integration Services Projects**, SQL Server et SSMS.
- `SSIS_Lab` existante et connexion de laboratoire fonctionnelle (chapitre 04).
- Connaître les variables du chapitre 14 et les paramètres/CSV du chapitre 15.
- Accès en lecture au jeu de CSV et autorisation de créer des tables **uniquement dans la base SSIS_Lab**.
- `AdventureWorksDW2025` est facultative et doit rester **en lecture seule**.

## Sécurité et limites du contrôle

Un `DELETE` doit toujours être filtré par `FichierSource`, sur une instance de test vérifiée. Ne pas employer de `TRUNCATE` sur une table partagée. Les journaux conservent les passages successifs ; ne pas les interpréter comme le nombre de lignes en cible. L'exécution dans Visual Studio/SSDT n'est **pas effectuée** par la génération des fichiers : cocher seulement après une exécution constatée.
