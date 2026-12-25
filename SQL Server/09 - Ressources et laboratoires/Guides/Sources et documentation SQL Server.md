---
title: "Sources et documentation SQL Server"
type: ressources
parcours: sql-server-lbd
---

# Sources et documentation SQL Server

## 1. Base principale du cours

La base officielle **AdventureWorks2025 OLTP** est utilisée directement dans tous les chapitres et les ateliers des lots 1 et 2. Les tables concernées sont notamment `Production.Product` et `Person.Person`. Les chiffres exacts de la sauvegarde sont **à constater dans SSMS** ; les résultats attendus du cours ne sont pas simulés comme s'ils avaient été exécutés.

- [Microsoft Learn — Télécharger et restaurer AdventureWorks2025](https://learn.microsoft.com/fr-fr/sql/samples/adventureworks-install-configure?view=sql-server-ver17)
- [GitHub Microsoft — Dépôt AdventureWorks](https://github.com/microsoft/sql-server-samples/tree/master/samples/databases/adventure-works)

## 2. Documentation T-SQL faisant autorité

- [Microsoft Learn — Référence du langage T-SQL](https://learn.microsoft.com/fr-fr/sql/t-sql/language-reference?view=sql-server-ver17)
- [SELECT (Transact-SQL)](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-transact-sql?view=sql-server-ver17)
- [ORDER BY, OFFSET et FETCH (Transact-SQL)](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-order-by-clause-transact-sql?view=sql-server-ver17)
- [TOP (Transact-SQL)](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17)
- [Installer SSMS (Microsoft)](https://learn.microsoft.com/fr-fr/sql/ssms/download-sql-server-management-studio-ssms)

## 3. Références pédagogiques fournies

- **Jamie Chan — *Learn SQL in One Day and Learn It Well*** : progression par petits exemples, exercices et projet. Le livre utilise MySQL : les commandes de ce cours ont été rédigées **en T-SQL**, pas recopiées depuis MySQL.
- **Marc Tejiogni — *Programmation événementielle*** : cadre pédagogique (objectifs, démonstrations, mise en pratique). Son code Visual Basic n'est pas source de syntaxe SQL.
- **Python pour débutants — cours pratique, exercices corrigés et projets** : inspiration pour les exercices gradués et les corrigés explicatifs.
- **Notre parcours C# Learning by Doing** : structure Obsidian, sommaires, projet fil rouge et tableau de bord de progression.

## 4. Périmètre de validation

Les noms des objets et la syntaxe de lecture sont fondés sur la documentation officielle et sur le schéma connu d'AdventureWorks. Les requêtes n'ont **pas été exécutées** sur une instance SQL Server dans cet environnement : aucune capture ni valeur chiffrée issue de l'exécution n'est prétendue dans ce lot.

[[00 - Accueil|Accueil]] · [[Installer SQL Server et AdventureWorks2025|Installation]]


## Références Microsoft supplémentaires — Filtrage (chapitres 04 à 06)

- [Condition de recherche avec WHERE](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/search-condition-transact-sql?view=sql-server-ver17)
- [Opérateurs de comparaison T-SQL](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/comparison-operators-transact-sql?view=sql-server-ver17)
- [Opérateurs logiques et ordre de priorité](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/logical-operators-transact-sql?view=sql-server-ver17)
- [IN](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/in-transact-sql?view=sql-server-ver17)
- [BETWEEN](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/between-transact-sql?view=sql-server-ver17)
- [LIKE et caractères génériques](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/like-transact-sql?view=sql-server-ver17)
- [NULL et logique à trois valeurs](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/null-and-unknown-transact-sql?view=sql-server-ver17)


## Sources additionnelles — chapitres 09 à 11

- [Microsoft Learn — `FROM` et les jointures en T-SQL](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/from-transact-sql?view=sql-server-ver17) : `INNER`, `LEFT`, `RIGHT`, `FULL`, emplacement de `ON` et de `WHERE`.
- [Microsoft Learn — jointures et performances](https://learn.microsoft.com/fr-fr/sql/relational-databases/performance/joins?view=sql-server-ver17) : sémantique des jointures et cardinalités.
- [Microsoft Learn — sous-requêtes](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-subqueries-transact-sql?view=sql-server-ver17) : requêtes scalaires, `IN (SELECT ...)`, sous-requêtes corrélées.
- [Microsoft Learn — `EXISTS`](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/exists-transact-sql?view=sql-server-ver17) : tester la présence d'une ligne.

Les leçons ont été rédigées spécialement pour le cours et ne reproduisent pas le texte de la documentation. Les résultats numériques d'AdventureWorks2025 doivent être vérifiés dans SSMS.


## Références Microsoft supplémentaires — chapitres 12 à 14

- [Opérateurs `UNION`, `EXCEPT`, `INTERSECT` — Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/set-operators-except-and-intersect-transact-sql?view=sql-server-ver17) : différence orientée et gestion des doublons.
- [`UNION` — Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/set-operators-union-transact-sql?view=sql-server-ver17) : compatibilité des colonnes et `UNION ALL`.
- [`CASE` — Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/case-transact-sql?view=sql-server-ver17) : formes simple et recherchée, résultats et conversion de types.
- [CTE `WITH` — Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql?view=sql-server-ver17) : portée, règles d'usage, CTE récursives.
- [CTE récursives — Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/queries/recursive-common-table-expression-transact-sql?view=sql-server-ver17) : ancre, récursion, terminaison et limites.

Le nouveau lot conserve **AdventureWorks2025 OLTP** comme source de tables métier, utilise des exemples entièrement rédigés en T-SQL et ne présente pas de chiffres non observés.


## Références Microsoft supplémentaires — chapitre 15

- [Clause `OVER` — Microsoft Learn](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-over-clause-transact-sql?view=sql-server-ver17) : partitions, ordre, cadre `ROWS` et cumuls.
- [Fonction `ROW_NUMBER`](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/row-number-transact-sql?view=sql-server-ver17) : numérotation et ordre de départage.
- [Fonction `RANK`](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/rank-transact-sql?view=sql-server-ver17) et [fonction `DENSE_RANK`](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/dense-rank-transact-sql?view=sql-server-ver17) : ex æquo et sauts de rang.
- [Fonction `LAG`](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/lag-transact-sql?view=sql-server-ver17) et [fonction `LEAD`](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/lead-transact-sql?view=sql-server-ver17) : valeurs précédente et suivante.

Le chapitre 15 applique ces fonctions aux données réelles d'`AdventureWorks2025`, et utilise un petit jeu explicite de trois scores uniquement pour démontrer les ex æquo de manière déterministe.

## Compléments Partie 5 — SQL Server professionnel

- [Tables temporaires / CREATE TABLE](https://learn.microsoft.com/fr-fr/sql/t-sql/statements/create-table-transact-sql?view=sql-server-ver17) : portée des `#temp` et `##temp`.
- [Afficher un plan d’exécution réel](https://learn.microsoft.com/fr-fr/sql/relational-databases/performance/display-an-actual-execution-plan?view=sql-server-ver17) : différences entre estimations et mesures.
- [Query Store](https://learn.microsoft.com/fr-fr/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store?view=sql-server-ver17) : historique des plans et performances.
- [Bonnes pratiques de sécurité SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/security/sql-server-security-best-practices?view=sql-server-ver17) : rôles et moindre privilège.
- [Assistant Import/Export](https://learn.microsoft.com/en-us/sql/integration-services/import-export-data/import-and-export-data-with-the-sql-server-import-and-export-wizard?view=sql-server-ver17) : échanges de données.
- [Sauvegardes et restauration SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/back-up-and-restore-of-sql-server-databases?view=sql-server-ver17) : sauvegarde et test de restauration.

Ces liens sont des références techniques ; les exercices restent conçus pour un environnement isolé et nécessitent une vérification effective sous SSMS.
