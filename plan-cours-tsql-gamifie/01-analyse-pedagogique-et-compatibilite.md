# 01 — Analyse pédagogique du cours pilote MS SQL Server & T-SQL et compatibilité multi-cours

> **Livrable M1 (F1 / AC1 & F2 / AC2) — Contrat d'interface `M1 → M2`**  
> **Cours pilote analysé :** `/run/media/alone/Data/projects/e-learning/formation-ms-sql-server-tsql`  
> **Périmètre multi-cours :** 9 répertoires de cours + `Docker_Note.md` sous `/run/media/alone/Data/projects/e-learning`  
> **Contrainte stricte :** Document d'analyse et d'architecture exclusivement (aucun code applicatif ReactJS / TailwindCSS généré).

---

## Table des matières

- [Synthèse exécutive & Invariants contractuels (`M1 → M2`)](#synthèse-exécutive--invariants-contractuels-m1--m2)
- [Partie 1 — Analyse complète du cours pilote `formation-ms-sql-server-tsql` (F1 / AC1)](#partie-1--analyse-complète-du-cours-pilote-formation-ms-sql-server-tsql-f1--ac1)
  - [1.1 Inventaire structurel et métriques exactes](#11-inventaire-structurel-et-métriques-exactes)
  - [1.2 Architecture pédagogique, progression et écarts d'estimation horaire](#12-architecture-pédagogique-progression-et-écarts-destimation-horaire)
  - [1.3 Conventions rédactionnelles, outillage cible et lacunes d'évaluation](#13-conventions-rédactionnelles-outillage-cible-et-lacunes-dévaluation)
  - [1.4 Schéma complet de la base `Boutique` et rôle de `WideWorldImporters`](#14-schéma-complet-de-la-base-boutique-et-rôle-de-wideworldimporters)
  - [1.5 Classification exhaustive des 70 exercices (`09-annexes/C-exercices/01..08`)](#15-classification-exhaustive-des-70-exercices-09-annexesc-exercices0108)
- [Partie 2 — Analyse des autres cours de `/run/media/alone/Data/projects/e-learning` & compatibilité multi-cours (F2 / AC2)](#partie-2--analyse-des-autres-cours-de-runmediaalonedataprojectse-learning--compatibilité-multi-cours-f2--ac2)
  - [2.1 Recensement complet des 8 autres cours et de `Docker_Note.md`](#21-recensement-complet-des-8-autres-cours-et-de-docker_notemd)
  - [2.2 Taxonomie en 3 familles et particularités / anomalies à gérer](#22-taxonomie-en-3-familles-et-particularités--anomalies-à-gérer)
  - [2.3 Principes d'architecture pour la compatibilité multi-cours (Contrat `M1 → M2`)](#23-principes-darchitecture-pour-la-compatibilité-multi-cours-contrat-m1--m2)

---

## Synthèse exécutive & Invariants contractuels (`M1 → M2`)

L'audit direct sur disque du dépôt `/run/media/alone/Data/projects/e-learning` établit un corpus total de **4 666 fichiers** hors `.git` (**3 410** fichiers Markdown) répartis en **9 formations francophones structurées** et **1 note autonome** (`Docker_Note.md`).

Le cours pilote `formation-ms-sql-server-tsql` totalise **262 fichiers** hors `.git` (**260 `.md`**, **1 `.sql`**, **1 `LICENSE`**), **162 145 lignes** et **699 787 mots Markdown** (**701 093 mots** au total). Il s'articule en **9 répertoires de premier niveau** (`01-introduction-et-concepts-fondamentaux` à `08-sujets-complementaires-et-ecosysteme` — regroupant **51 sections** et **182 sous-sections** — plus `09-annexes/` composé de **18 fichiers** dont les annexes **A à H**, le script `Boutique` à **6 tables / 73 lignes**, et **70 exercices**).

Les jalons suivants (`M2`, `M3`, `M4`) **doivent respecter sans divergence** les invariants vérifiés ci-dessous :

1. **Identifiants exacts du cours pilote :** `01-introduction-et-concepts-fondamentaux` à `09-annexes`, **51 sections**, **182 sous-sections**, **70 exercices** (`13 ⭐`, `32 ⭐⭐`, `25 ⭐⭐⭐`), **6 tables `Boutique` / 73 lignes**.
2. **Correction d'estimation horaire :** Le `README.md` racine sous-estime fortement la charge réelle (**40–50 h** annoncées, dont **22–27 h** pour M5–M8) par rapport aux `README.md` modulaires (**47 h 15 – 70 h+** pour M5, M7 et M8 seuls, sans compter M6). M2 doit adopter la règle de normalisation horaire définie en § 1.2.
3. **Lacunes natives d'évaluation :** **0 QCM / quiz interactif** dans `formation-ms-sql-server-tsql` et seulement **3 / 70 exercices** (`1.1`, `1.6`, `2.5`) dotés d'un bloc `💡 Indice` sur disque (**67 indices progressifs** à concevoir en M2).
4. **Réalité dialectale T-SQL :** Seuls **23 / 70 exercices (32,9 %)** sont des `SELECT` exécutables sur `Boutique` (dont **5** solutions strictement incompatibles telles quelles avec SQLite / `sql.js` brut sans pré-processeur dialectal ni routage SQL Server 2022 : `3.3`/`5.3` littéraux `N'...'`, `3.6` `TOP (3)`, `4.3`/`4.4` concaténation `+` produisant silencieusement `0` ; tandis que `4.8` `WITH` sans `RECURSIVE` s'exécute nativement en SQLite et ne requiert `WITH RECURSIVE` que pour la portabilité ANSI/PostgreSQL, et que `4.9`–`4.10` nécessitent SQLite ≥ 3.25), contre **14 / 70 (20,0 %)** conceptuels, **7 / 70 (10,0 %)** DDL/DML sur `Boutique`, et **26 / 70 (37,1 %)** relevant de la programmabilité, du TCL, des index, de l'administration ou des extensions SQL Server 2022+. M2 doit donc privilégier une **architecture d'exécution SQL hybride**.
5. **Compatibilité multi-cours :** Les 9 cours se répartissent en **3 familles** (`Famille A : Vaults DataviewJS LBD`, `Famille B : Vaults 30 chapitres / 10 lots`, `Famille C : Repo GitHub Markdown`) nécessitant un modèle canonique `CourseManifest`, **3 adaptateurs d'ingestion** (avec règle de déduplication `SSIS/` et exclusion `*.zip` pour `C#.zip`), un parseur dual Markdown / Obsidian / Quiz (4 formats de QCM) et une matrice `ExecutionProvider` pluggable.

---

# Partie 1 — Analyse complète du cours pilote `formation-ms-sql-server-tsql` (F1 / AC1)

## 1.1 Inventaire structurel et métriques exactes

### 1.1.1 Métriques globales et arborescence racine

L'inspection exhaustive de `/run/media/alone/Data/projects/e-learning/formation-ms-sql-server-tsql` (hors répertoire `.git`) donne les totaux exacts suivants :

- **Fichiers totaux hors `.git` :** **262 fichiers**, répartis en **260 `.md`**, **1 `.sql`** (`09-annexes/B-base-exemple/boutique-creation.sql`) et **1 fichier sans extension** (`LICENSE`).
- **Volume total :** **162 145 lignes** et **701 093 mots** (dont **161 865 lignes** et **699 787 mots** pour les 260 `.md`, **211 lignes / 982 mots** pour `boutique-creation.sql`, et **69 lignes / 324 mots** pour `LICENSE`).
- **Fichiers racine (3 fichiers, 658 lignes, 3 572 mots) :**
  - `LICENSE` (69 lignes, 324 mots) : Licence Creative Commons Attribution 4.0 International (CC BY 4.0), Copyright (c) 2025-2026 Nicolas DEOUX (`https://github.com/NDXDeveloper/formation-ms-sql-server-tsql`).
  - `README.md` (314 lignes, 1 355 mots) : Présentation générale, badges (`SQL Server 2022+`, `Modules 8/8`, `Chapitres 51`, `Annexes 8`, `Langue Français`), volume annoncé (`40-50h`), prérequis, démarrage rapide, arborescence, parcours conseillés (`Débutant` 1–3, `Intermédiaire` 4, `Avancé` 5–8), FAQ.
  - `SOMMAIRE.md` (275 lignes, 1 893 mots) : Index hiérarchique maître reliant les 8 modules, les 51 sections, les 182 sous-sections et les annexes A à H (`Version cible : SQL Server 2022+`).

### 1.1.2 Clarification terminologique (`README.md` vs arborescence disque)

Le `README.md` racine affiche dans ses badges : `Modules 8/8`, `Chapitres 51` et `Annexes 8`. Sur disque, l'arborescence de premier niveau comprend **9 répertoires numérotés** :
- **8 répertoires de modules** (`01-introduction-et-concepts-fondamentaux` à `08-sujets-complementaires-et-ecosysteme`), qui contiennent chacun 1 `README.md` de module, des fichiers de **sections** (`NN-*.md`, au nombre de **51** au total, appelés « chapitres » dans les badges du `README.md` racine) et des fichiers de **sous-sections** (`NN.M-*.md`, au nombre de **182** au total).
- **1 répertoire d'annexes** (`09-annexes`), composé de **18 fichiers** matérialisant les **8 annexes A à H** (dont les sous-dossiers `B-base-exemple/` et `C-exercices/`).

Ainsi, l'appellation « 9 chapitres » de l'énoncé initial correspond exactement aux **9 répertoires de premier niveau (`01-` à `09-`)**, tandis que les « 51 chapitres » du badge GitHub correspondent aux **51 fichiers de sections `NN-*.md`**.

### 1.1.3 Tableau détaillé des 9 répertoires et de la racine

| # | Rôle | Nom exact du répertoire | `README.md` | Sections (`NN-*.md`) | Sous-sections (`NN.M-*.md`) | Autres fichiers | Total fichiers | Lignes | Mots |
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|
| 0 | Racine | `.` (`LICENSE`, `README.md`, `SOMMAIRE.md`) | 1 | 0 | 0 | 2 | **3** | 658 | 3 572 |
| 1 | Module 1 | `01-introduction-et-concepts-fondamentaux` | 1 | 4 | 10 | 0 | **15** | 9 187 | 43 073 |
| 2 | Module 2 | `02-definition-et-manipulation-des-donnees` | 1 | 6 | 21 | 0 | **28** | 19 963 | 83 363 |
| 3 | Module 3 | `03-interrogation-des-donnees-select` | 1 | 5 | 16 | 0 | **22** | 13 328 | 52 135 |
| 4 | Module 4 | `04-techniques-de-requetage-avancees` | 1 | 6 | 26 | 0 | **33** | 22 628 | 94 347 |
| 5 | Module 5 | `05-programmabilite-en-tsql` | 1 | 8 | 31 | 0 | **40** | 31 886 | 120 846 |
| 6 | Module 6 | `06-gestion-des-transactions-et-concurrence` | 1 | 4 | 16 | 0 | **21** | 13 859 | 61 112 |
| 7 | Module 7 | `07-optimisation-performance-et-maintenance` | 1 | 8 | 31 | 0 | **40** | 24 914 | 120 280 |
| 8 | Module 8 | `08-sujets-complementaires-et-ecosysteme` | 1 | 10 | 31 | 0 | **42** | 22 833 | 106 773 |
| 9 | Annexes | `09-annexes` | 3 | 0 | 0 | 15 | **18** | 2 889 | 15 592 |
| **Total** | **Racine + 9 répertoires** | | **12** | **51** | **182** | **17** | **262** | **162 145** | **701 093** *(699 787 `.md`)* |

*(Note : Les **12** `README.md` se décomposent en 1 à la racine, 8 à la racine des modules `01-`..`08-`, et 3 dans `09-annexes/` [`README.md`, `B-base-exemple/README.md`, `C-exercices/README.md`]. Les **17** autres fichiers sont `LICENSE` et `SOMMAIRE.md` à la racine, plus 15 fichiers dans `09-annexes/`. Total exact : `12 + 51 + 182 + 17 = 262`.)*

### 1.1.4 Inventaire complet des 18 fichiers de `09-annexes/`

| Chemin relatif à `09-annexes/` | Lignes | Mots | Rôle et contenu vérifié sur disque |
|---|---:|---:|---|
| `README.md` | 51 | 384 | Index des annexes pratiques (A–C) et de référence (D–H), méthode de travail en 5 étapes |
| `A-guide-installation.md` | 207 | 1 331 | Éditions (`Developer` recommandée, `Express` limitée, `Standard`/`Enterprise`/`Evaluation`), installation Windows, Docker Linux (`mcr.microsoft.com/mssql/server:2022-latest`, Rosetta Apple Silicon, retrait Azure SQL Edge sept. 2025), Azure SQL Database, outils clients (`SSMS`, `VS Code + MSSQL` successeur officiel d'Azure Data Studio retiré le **28 février 2026**, `sqlcmd`), test `SELECT @@VERSION` |
| `B-base-exemple/README.md` | 124 | 702 | Présentation de `Boutique` (6 tables, ERD ASCII, Ch. 1–6) et de `WideWorldImporters` (restauration `.bak` via `RESTORE FILELISTONLY` / `MOVE`, recommandée pour Ch. 7, § 8.1–8.3 et § 8.7) |
| `B-base-exemple/boutique-creation.sql` | 211 | 982 | Script idempotent (`SINGLE_USER` + `DROP DATABASE` + `CREATE DATABASE Boutique`) créant les 6 tables, contraintes nommées et 73 lignes d'amorçage |
| `C-exercices/README.md` | 53 | 366 | Méthodologie, échelle de difficulté (`⭐`/`⭐⭐`/`⭐⭐⭐`), légende des marqueurs (`📝`/`💡`/`✅`/`🧠`), index des séries `C.1`–`C.8` |
| `C-exercices/01-introduction.md` | 119 | 853 | 6 exercices conceptuels (`1.1`–`1.6`) + rubrique *Pour aller plus loin* |
| `C-exercices/02-ddl-dml.md` | 148 | 878 | 9 exercices DDL/DML (`2.1`–`2.9`) |
| `C-exercices/03-select.md` | 189 | 838 | 10 exercices `SELECT` (`3.1`–`3.10`) + 1 `Défi de synthèse` (**11 exercices au total**) |
| `C-exercices/04-requetage-avance.md` | 196 | 942 | 10 exercices de requêtage avancé (`4.1`–`4.10`) |
| `C-exercices/05-programmabilite.md` | 225 | 958 | 10 exercices de programmabilité T-SQL (`5.1`–`5.10`) |
| `C-exercices/06-transactions.md` | 128 | 749 | 7 exercices transactions et concurrence (`6.1`–`6.7`) |
| `C-exercices/07-performance.md` | 139 | 782 | 9 exercices index, SARGability, plans et sauvegardes (`7.1`–`7.9`) |
| `C-exercices/08-sujets-complementaires.md` | 148 | 626 | 8 exercices écosystème SQL Server (`8.1`–`8.8`) |
| `D-aide-memoire-tsql.md` | 288 | 1 118 | Aide-mémoire T-SQL complet : DDL, DML, `SELECT` (incluant ordre logique), filtrage, agrégation, jointures, CTE, fenêtrage, ensembles, fonctions scalaires, variables/flux, procs/UDFs, `TRY/CATCH`, index, `BACKUP`, métadonnées `sys.*` |
| `E-types-de-donnees.md` | 143 | 985 | Tableaux de référence (tailles en octets, plages, précision) : entiers, décimaux exacts, flottants, chaînes (et dépréciations `TEXT`/`NTEXT`), dates, binaires (`IMAGE` déprécié), types spéciaux (`UNIQUEIDENTIFIER`, `ROWVERSION`, `XML`, `GEOGRAPHY`/`GEOMETRY`, `NVARCHAR(MAX)` + `ISJSON`), pièges fréquents |
| `F-mots-cles-et-conventions.md` | 141 | 947 | Mots-clés réservés + échappement `[ ]`, alerte préfixe `sp_` vs `usp_`, nommage `PascalCase` et pluriel (`Clients`, `Produits`), préfixes normalisés (`PK_`, `FK_`, `UQ_`, `CK_`, `DF_`, `IX_`, `v_`/`vw_`, `usp_`, `fn_`, `trg_`) |
| `G-glossaire.md` | 267 | 1 380 | Glossaire alphabétique (`A` à `X`, **109 entrées** d'`ACID` à `XML`) avec renvois systématiques `§x.y.z` |
| `H-ressources.md` | 112 | 771 | Documentation Microsoft Learn, outils (`SSMS`, `VS Code MSSQL`, `dbatools`, Ola Hallengren, Brent Ozar First Responder Kit, `sp_WhoIsActive`), blogs de référence, certifications (`DP-300`, `DP-900`) |

### 1.1.5 Recensement exhaustif des 51 sections et des 182 sous-sections

Chaque section `NN-*.md` et chaque sous-section `NN.M-*.md` sur disque correspond 1-pour-1 à `SOMMAIRE.md` :

| Module | ID Section | Fichier / Titre exact de section (`SOMMAIRE.md`) | Nb sous-sections | Sous-sections couvertes (`NN.M`) |
|---|---|---|---:|---|
| **M1** (`01-`) | `1.1` | `01-quest-ce-quune-base-de-donnees.md` — Qu'est-ce qu'une base de données ? | 3 | `1.1.1` Données/infos, `1.1.2` Modèle relationnel, `1.1.3` SGBD vs SGBDR |
| M1 | `1.2` | `02-presentation-de-microsoft-sql-server.md` — Présentation de Microsoft SQL Server | 3 | `1.2.1` Histoire/éditions, `1.2.2` Architecture (Instance/Services/BD), `1.2.3` Outils (SSMS, VS Code) |
| M1 | `1.3` | `03-le-langage-sql-et-tsql.md` — Le langage SQL et T-SQL | 2 | `1.3.1` Qu'est-ce que T-SQL ?, `1.3.2` Sous-langages DDL/DML/DCL/TCL |
| M1 | `1.4` | `04-concepts-de-base-des-tables.md` — Concepts de base des tables | 2 | `1.4.1` Tables, colonnes, lignes, `1.4.2` Schémas (organisation logique) |
| **M2** (`02-`) | `2.1` | `01-les-types-de-donnees.md` — Les types de données (Data Types) | 4 | `2.1.1` Numériques, `2.1.2` Chaînes, `2.1.3` Date et heure, `2.1.4` Autres types (`BIT`, `UNIQUEIDENTIFIER`) |
| M2 | `2.2` | `02-ddl-creation-et-gestion-des-objets.md` — DDL : Création et Gestion des objets | 4 | `2.2.1` `CREATE DATABASE`, `2.2.2` `CREATE TABLE`, `2.2.3` `ALTER TABLE`, `2.2.4` `DROP`/`TRUNCATE` |
| M2 | `2.3` | `03-contraintes-integrite.md` — Contraintes d'intégrité (Constraints) | 6 | `2.3.1` `PRIMARY KEY`, `2.3.2` `FOREIGN KEY`, `2.3.3` `UNIQUE`, `2.3.4` `CHECK`, `2.3.5` `DEFAULT`, `2.3.6` `NOT NULL` vs `NULL` |
| M2 | `2.4` | `04-dml-insertion-de-donnees.md` — DML : Insertion de données | 3 | `2.4.1` `INSERT INTO ... VALUES`, `2.4.2` Insertion multiple, `2.4.3` `INSERT INTO ... SELECT` |
| M2 | `2.5` | `05-dml-modification-de-donnees.md` — DML : Modification de données | 2 | `2.5.1` `UPDATE ... SET ... WHERE`, `2.5.2` Importance de la clause `WHERE` |
| M2 | `2.6` | `06-dml-suppression-de-donnees.md` — DML : Suppression de données | 2 | `2.6.1` `DELETE FROM ... WHERE`, `2.6.2` Différence `DELETE` vs `TRUNCATE` |
| **M3** (`03-`) | `3.1` | `01-structure-de-base-de-select.md` — La structure de base de SELECT | 3 | `3.1.1` `SELECT` et `FROM`, `3.1.2` `SELECT *`, `3.1.3` Alias (`AS`) |
| M3 | `3.2` | `02-filtrage-des-donnees.md` — Filtrage des données | 5 | `3.2.1` `WHERE`, `3.2.2` Comparaison, `3.2.3` Logiques (`AND`/`OR`/`NOT`), `3.2.4` `IN`/`BETWEEN`/`LIKE`, `3.2.5` `IS NULL` |
| M3 | `3.3` | `03-tri-et-limitation-des-resultats.md` — Tri et limitation des résultats | 3 | `3.3.1` `ORDER BY`, `3.3.2` `TOP (n)` / `PERCENT`, `3.3.3` `OFFSET` / `FETCH NEXT` |
| M3 | `3.4` | `04-fonctions-dagregation.md` — Fonctions d'agrégation | 2 | `3.4.1` `COUNT`/`SUM`/`AVG`/`MIN`/`MAX`, `3.4.2` `DISTINCT` |
| M3 | `3.5` | `05-regroupement-des-donnees.md` — Regroupement des données | 3 | `3.5.1` `GROUP BY`, `3.5.2` `HAVING`, `3.5.3` Ordre logique (`FROM→WHERE→GROUP BY→HAVING→SELECT→ORDER BY`) |
| **M4** (`04-`) | `4.1` | `01-jointures-joins.md` — Jointures (Joins) | 7 | `4.1.1` Théorie/cartésien, `4.1.2` `INNER`, `4.1.3` `LEFT`, `4.1.4` `RIGHT`, `4.1.5` `FULL`, `4.1.6` `CROSS`, `4.1.7` Auto-jointures |
| M4 | `4.2` | `02-sous-requetes-subqueries.md` — Sous-requêtes (Subqueries) | 4 | `4.2.1` Scalaires, `4.2.2` `WHERE` (`IN`/`EXISTS`), `4.2.3` Corrélées, `4.2.4` Tables dérivées (`FROM`) |
| M4 | `4.3` | `03-expressions-de-table-communes-cte.md` — Expressions de Table Communes (CTE) | 3 | `4.3.1` `WITH ... AS`, `4.3.2` Avantages, `4.3.3` CTE récursives |
| M4 | `4.4` | `04-operateurs-ensemble-set-operators.md` — Opérateurs d'ensemble (Set Operators) | 4 | `4.4.1` `UNION`, `4.4.2` `UNION ALL`, `4.4.3` `INTERSECT`, `4.4.4` `EXCEPT` |
| M4 | `4.5` | `05-fonctions-de-fenetrage-window-functions.md` — Fonctions de fenêtrage (Window Functions) | 5 | `4.5.1` `OVER()`, `4.5.2` `PARTITION BY`, `4.5.3` `ROW_NUMBER`/`RANK`/`DENSE_RANK`/`NTILE`, `4.5.4` Agrégats analytiques, `4.5.5` `LAG`/`LEAD` |
| M4 | `4.6` | `06-manipulation-de-donnees-avancee.md` — Manipulation de données avancée | 3 | `4.6.1` `PIVOT`/`UNPIVOT`, `4.6.2` `CROSS`/`OUTER APPLY`, `4.6.3` `MERGE` |
| **M5** (`05-`) | `5.1` | `01-variables-et-lots-batches.md` — Variables et Lots (Batches) | 3 | `5.1.1` `DECLARE`/`SET`/`SELECT`, `5.1.2` Locales vs globales (`@@ROWCOUNT`), `5.1.3` Batch et `GO` |
| M5 | `5.2` | `02-structures-de-controle.md` — Structures de contrôle | 4 | `5.2.1` `BEGIN ... END`, `5.2.2` `IF ... ELSE`, `5.2.3` `WHILE`/`BREAK`/`CONTINUE`, `5.2.4` `CASE` |
| M5 | `5.3` | `03-gestion-des-erreurs.md` — Gestion des erreurs | 3 | `5.3.1` `TRY ... CATCH`, `5.3.2` `ERROR_NUMBER`/`ERROR_MESSAGE`, `5.3.3` `RAISERROR` vs `THROW` |
| M5 | `5.4` | `04-vues-views.md` — Vues (Views) | 4 | `5.4.1` `CREATE VIEW`, `5.4.2` Avantages, `5.4.3` Limitations, `5.4.4` Vues indexées |
| M5 | `5.5` | `05-procedures-stockees-stored-procedures.md` — Procédures Stockées (Stored Procedures) | 5 | `5.5.1` `CREATE PROCEDURE`, `5.5.2` `INPUT`/`OUTPUT`, `5.5.3` `RETURN`, `5.5.4` `EXEC`, `5.5.5` Avantages |
| M5 | `5.6` | `06-fonctions-utilisateur-udf.md` — Fonctions Utilisateur (UDF) | 4 | `5.6.1` Scalaires, `5.6.2` TVF Inline, `5.6.3` TVF Multi-statement, `5.6.4` Limitations perf. |
| M5 | `5.7` | `07-triggers-declencheurs.md` — Triggers (Déclencheurs) | 5 | `5.7.1` Quand utiliser, `5.7.2` `AFTER`/`FOR`, `5.7.3` `INSERTED`/`DELETED`, `5.7.4` `INSTEAD OF`, `5.7.5` Triggers DDL |
| M5 | `5.8` | `08-sql-dynamique.md` — SQL Dynamique | 3 | `5.8.1` `EXEC` vs `sp_executesql`, `5.8.2` Injection SQL, `5.8.3` Paramétrisation `sp_executesql` |
| **M6** (`06-`) | `6.1` | `01-transactions-et-acid.md` — Transactions et ACID | 2 | `6.1.1` Concept de transaction, `6.1.2` Propriétés ACID |
| M6 | `6.2` | `02-controle-des-transactions-tcl.md` — Contrôle des transactions (TCL) | 5 | `6.2.1` `BEGIN TRAN`, `6.2.2` `COMMIT`, `6.2.3` `ROLLBACK`, `6.2.4` `SAVE TRANSACTION`, `6.2.5` Implicites vs explicites |
| M6 | `6.3` | `03-concurrence-et-verrouillage-locking.md` — Concurrence et Verrouillage (Locking) | 3 | `6.3.1` Dirty/Non-Repeatable/Phantom Reads, `6.3.2` Locks/Blocking, `6.3.3` Deadlocks |
| M6 | `6.4` | `04-niveaux-isolation-des-transactions.md` — Niveaux d'isolation des transactions | 6 | `6.4.1` `READ UNCOMMITTED`, `6.4.2` `READ COMMITTED`, `6.4.3` `RCSI`, `6.4.4` `REPEATABLE READ`, `6.4.5` `SERIALIZABLE`, `6.4.6` `SNAPSHOT` |
| **M7** (`07-`) | `7.1` | `01-index-concepts-fondamentaux.md` — Index : Concepts fondamentaux | 4 | `7.1.1` Pourquoi indexer, `7.1.2` `Clustered` (Heap vs B-Tree), `7.1.3` `Non-Clustered`, `7.1.4` Index Uniques |
| M7 | `7.2` | `02-index-concepts-avances.md` — Index : Concepts avancés | 4 | `7.2.1` Composites & ordre, `7.2.2` Filtrés (`WHERE`), `7.2.3` `INCLUDE`, `7.2.4` Coût écritures DML |
| M7 | `7.3` | `03-plans-execution.md` — Plans d'exécution (Execution Plans) | 4 | `7.3.1` Définition, `7.3.2` Lecture graphique, `7.3.3` Seek/Scan & Loop/Hash/Merge Join, `7.3.4` Goulots |
| M7 | `7.4` | `04-statistiques.md` — Statistiques | 3 | `7.4.1` Rôle optimiseur, `7.4.2` Création/MAJ, `7.4.3` Parameter Sniffing (concept) |
| M7 | `7.5` | `05-query-store.md` — Query Store (Magasin de requêtes) | 4 | `7.5.1` Intro, `7.5.2` Régressions, `7.5.3` Forcer un plan, `7.5.4` Analyse historique |
| M7 | `7.6` | `06-bonnes-pratiques-tsql-sargability.md` — Bonnes pratiques de T-SQL (SARGability) | 3 | `7.6.1` SARGability, `7.6.2` Fonctions dans `WHERE`, `7.6.3` Éviter `SELECT *` |
| M7 | `7.7` | `07-maintenance-et-integrite.md` — Maintenance et Intégrité (Concepts pour développeurs) | 3 | `7.7.1` Fragmentation interne/externe, `7.7.2` `REBUILD` vs `REORGANIZE`, `7.7.3` `DBCC CHECKDB` |
| M7 | `7.8` | `08-sauvegarde-et-restauration.md` — Sauvegarde et Restauration (BACKUP / RESTORE) | 6 | `7.8.1` Modèles (`FULL`/`SIMPLE`/`BULK_LOGGED`), `7.8.2` Types backup, `7.8.3` `BACKUP DB/LOG`, `7.8.4` `RESTORE`, `7.8.5` PITR, `7.8.6` RTO/RPO |
| **M8** (`08-`) | `8.1` | `01-gestion-des-donnees-xml.md` — Gestion des données XML | 3 | `8.1.1` Type `XML`, `8.1.2` XQuery (`.nodes()`, `.value()`), `8.1.3` `FOR XML` |
| M8 | `8.2` | `02-gestion-des-donnees-json.md` — Gestion des données JSON | 4 | `8.2.1` Stockage `NVARCHAR`, `8.2.2` `ISJSON`/`JSON_VALUE`/`JSON_QUERY`, `8.2.3` `OPENJSON`, `8.2.4` `FOR JSON` |
| M8 | `8.3` | `03-tables-temporelles-temporal-tables.md` — Tables temporelles (Temporal Tables) | 3 | `8.3.1` Historisation auto, `8.3.2` `SYSTEM_VERSIONING`, `8.3.3` `FOR SYSTEM_TIME AS OF` |
| M8 | `8.4` | `04-securite-au-niveau-tsql-dcl.md` — Sécurité au niveau T-SQL (DCL) | 5 | `8.4.1` Logins/Users/Rôles/Schémas, `8.4.2` `GRANT`, `8.4.3` `DENY`, `8.4.4` `REVOKE`, `8.4.5` `EXECUTE AS` |
| M8 | `8.5` | `05-concepts-de-haute-disponibilite-hadr.md` — Concepts de Haute Disponibilité (HA/DR) | 3 | `8.5.1` AlwaysOn AG, `8.5.2` Implications dev, `8.5.3` Log Shipping & Clustering |
| M8 | `8.6` | `06-sql-server-et-le-cloud-azure.md` — SQL Server et le Cloud (Azure) | 3 | `8.6.1` IaaS vs PaaS, `8.6.2` Managed Instance vs Single DB, `8.6.3` DTU vs vCore |
| M8 | `8.7` | `07-index-columnstore.md` — Index Columnstore (analytique et entrepôt de données) | 3 | `8.7.1` Colonnes vs lignes, `8.7.2` CCI et NCCI, `8.7.3` Batch mode & limites |
| M8 | `8.8` | `08-recherche-plein-texte.md` — Recherche plein texte (Full-Text Search) | 2 | `8.8.1` Catalogues & index, `8.8.2` `CONTAINS` & `FREETEXT` |
| M8 | `8.9` | `09-types-spatiaux.md` — Types spatiaux (GEOGRAPHY et GEOMETRY) | 2 | `8.9.1` `GEOMETRY` vs `GEOGRAPHY`, `8.9.2` `STDistance`/`STIntersects` & index |
| M8 | `8.10` | `10-in-memory-oltp.md` — In-Memory OLTP (tables à mémoire optimisée) | 3 | `8.10.1` Concurrence optimiste MVCC, `8.10.2` Procs compilées natif, `8.10.3` Cas d'usage & limites |
| **Total** | **51 sections** | | **182 sous-sections** | **Cohérence 100 % vérifiée entre disque et `SOMMAIRE.md`** |

---

## 1.2 Architecture pédagogique, progression et écarts d'estimation horaire

### 1.2.1 Public cible et profils d'apprenants

Les fichiers `README.md` (racine, lignes 33 et 82–98) et `01-introduction-et-concepts-fondamentaux/README.md` (lignes 31–56) positionnent la formation pour **tous niveaux** avec **zéro prérequis SQL ou de programmation** pour démarrer le Module 1 (seule la maîtrise de l'outil informatique courant est requise). Cinq profils cibles sont explicitement nommés :

1. **Développeur débutant** souhaitant interagir proprement avec SQL Server ;
2. **Analyste en devenir** (notamment en transition depuis Excel) ;
3. **Étudiant** en informatique ou data ;
4. **Professionnel en reconversion** vers les métiers de la donnée ;
5. **Testeur QA** devant vérifier l'état et l'intégrité des données en base.

### 1.2.2 Courbe de progression, prérequis et spécialisation par rôle

La formation est structurée en **4 paliers progressifs**, dont les prérequis inter-modules créent un graphe de dépendances explicite exploitable par un arbre de compétences :

- **Palier 1 — Débutant (`M1–M3`) :**
  - `M1` (`01-`) : Fondations purement conceptuelles (modèle relationnel, SGBD/SGBDR, architecture SQL Server, sous-langages, tables/schémas). Aucun prérequis SQL.
  - `M2` (`02-`) : Typage de données, DDL, contraintes d'intégrité, DML (`INSERT`/`UPDATE`/`DELETE`), bonnes pratiques de nommage, gestion du `NULL`. Prérequis : M1.
  - `M3` (`03-`) : Qualifié de `Débutant à Intermédiaire` dans `SOMMAIRE.md:51`. Requêtage `SELECT`, filtrage, tri/pagination (`TOP`, `OFFSET/FETCH`), agrégations, `GROUP BY`/`HAVING` et **ordre logique d'exécution** (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`). Prérequis : M1–M2.
- **Palier 2 — Intermédiaire (`M4`) :**
  - `M4` (`04-`) : Jointures (incluant auto-jointures), sous-requêtes corrélées, CTE & CTE récursives, opérateurs d'ensemble, fonctions de fenêtrage (`OVER`, `PARTITION BY`, `ROW_NUMBER`/`RANK`/`DENSE_RANK`/`NTILE`, `LAG`/`LEAD`), `PIVOT`/`UNPIVOT`/`APPLY`/`MERGE`. Prérequis : M2–M3.
  - `04-.../README.md` introduit une **matrice de priorités par section** (`MUST HAVE ⭐⭐⭐` à `SPÉCIALISÉ ⭐`, lignes 275–293) et des **parcours filtrés par rôle** (`Développeur`, `Analyste`, `DBA`, lignes 295–309).
- **Palier 3 — Avancé séquentiel (`M5–M7`) :**
  - `M5` (`05-`) : Programmabilité T-SQL graduée en étoiles de `5.1` (`★☆☆☆☆`) à `5.7–5.8` (`★★★★☆`) : variables/`GO`, flux, `TRY/CATCH`/`THROW`, vues, procédures stockées (`OUTPUT`/`RETURN`), UDF, triggers, SQL dynamique (`sp_executesql`). Prérequis : M1–M4.
  - `M6` (`06-`) : Transactions ACID, TCL (`SAVE TRANSACTION`), verrous/blocages/deadlocks, 5 niveaux d'isolation + `RCSI`. Prérequis : M2–M5 (notamment `INSERT`/`UPDATE`/`DELETE`, `TRY/CATCH`).
  - `M7` (`07-`) : Performance et maintenance avec double étiquetage **impact (`⚡⚡` à `⚡⚡⚡⚡⚡`)** et **difficulté (`⭐⭐` à `⭐⭐⭐⭐`)** : indexation avancée (`INCLUDE`, filtrés, composites), plans d'exécution, statistiques & *parameter sniffing*, Query Store, SARGability, fragmentation/`DBCC CHECKDB`, `BACKUP`/`RESTORE`/PITR. Prérequis : M1–M6.
- **Palier 4 — Avancé modulaire non-séquentiel (`M8`) :**
  - `08-.../README.md` (lignes 383–409) stipule explicitement que **M8 est non séquentiel** : les 10 sections sont des modules indépendants à piocher selon le besoin métier, hiérarchisés en **4 niveaux de priorité** (prérequis : M1–M4 + bases M6 ; M7 et vues/triggers conseillés) :
    - **Priorité HAUTE :** `8.2` JSON, `8.4` Sécurité (DCL), `8.6` Cloud Azure ;
    - **Priorité MOYENNE :** `8.3` Tables temporelles, `8.1` XML ;
    - **Priorité CONCEPTUELLE :** `8.5` Haute Disponibilité (HA/DR) ;
    - **Priorité SPÉCIALISÉE :** `8.7` Index Columnstore, `8.8` Recherche plein texte, `8.9` Types spatiaux, `8.10` In-Memory OLTP.

### 1.2.3 Écarts d'estimation horaire et règle de normalisation `M1 → M2`

L'audit comparatif entre le `README.md` racine et les `README.md` de chaque module met en évidence une **divergence majeure** sur le volume horaire :

| Périmètre | `README.md` racine (`:45`, `:213-217`) | `README.md` du module | Écart / Diagnostic vérifié |
|---|---|---|---|
| **M1** (`01-`) | Inclus dans `12–15 h` (M1–M3) | **4–5 h** (somme exacte 3 h 30–4 h 45 : `1.1` 45–60 m, `1.2` 60–90 m, `1.3` 45–60 m, `1.4` 60–75 m) | Cohérent avec le bloc M1–M3 |
| **M2** (`02-`) | Inclus dans `12–15 h` (M1–M3) | **Non chiffré** (aucun tableau horaire) | Durée absente au niveau du module |
| **M3** (`03-`) | Inclus dans `12–15 h` (M1–M3) | **Non chiffré** (aucun tableau horaire) | Durée absente au niveau du module |
| **M4** (`04-`) | **6–8 h** (M4 seul) | **Qualitatif uniquement** (*Rapide* / *Moyen* / *Moyen à long*) | Pas de chiffrage en heures dans le module |
| **M5** (`05-`) | Inclus dans `22–27 h` (M5–M8) | **16–24 h** (`5.1` 1–2 h, `5.2` 3–4 h, `5.3` 2–3 h, `5.4` 1–2 h, `5.5` 3–4 h, `5.6` 2–3 h, `5.7` 2–3 h, `5.8` 2–3 h) | **Écart critique :** M5 seul consomme 73–89 % du budget racine `22–27 h` prévu pour M5–M8 |
| **M6** (`06-`) | Inclus dans `22–27 h` (M5–M8) | **Non chiffré** (aucun tableau horaire) | Durée absente au niveau du module |
| **M7** (`07-`) | Inclus dans `22–27 h` (M5–M8) | **12–16 h** (`7.1` 2–2,5 h, `7.2` 2–2,5 h, `7.3` 1,5–2 h, `7.4` 1–1,5 h, `7.5` 1–1,5 h, `7.6` 1,5–2 h, `7.7` 1–1,5 h, `7.8` 2–2,5 h) | **Écart critique :** M5 + M7 = **28–40 h**, dépassant déjà les `22–27 h` de M5–M8 |
| **M8** (`08-`) | Inclus dans `22–27 h` (M5–M8) | **8 h 15–13 h lecture + 11–17 h pratique = 19 h 15–30 h** (somme `8.1`–`8.10` ; pratique `8.5` et `8.6` optionnelle) | **Écart critique :** M5 + M7 + M8 = **47 h 15–70 h** |
| **Total M1–M8** | **40–50 h** (`README.md:45,251`) | **~65–93 h+** (M1–M4 `18–23 h` + M5/M7/M8 `47 h 15–70 h` + M6 non chiffré) | Sous-estimation racine de **~25–43 h** (vraisemblablement due aux ajouts v1.0.0 : § 7.8, § 8.7–8.10, annexes) |

**Règle de normalisation imposée à M2 (`03-*`) :**
- Ne pas afficher l'estimation globale obsolète `40–50 h` comme durée de complétion complète à 100 %.
- Exposer deux durées distinctes dans l'interface gamifiée :
  1. **Parcours Cœur (M1–M7 + M8 Priorité Haute `8.2, 8.4, 8.6`) :** **~55–75 h** (en attribuant des estimations calibrées de **4–5 h** pour M2, **4–5 h** pour M3, **6–8 h** pour M4, et **4–6 h** pour M6 d'après leur volumétrie en mots et exercices) ;
  2. **Complétion Intégrale 100 % (M1–M8 complet + 70 exercices) :** **~70–95 h**.

---

## 1.3 Conventions rédactionnelles, outillage cible et lacunes d'évaluation

### 1.3.1 Empreinte rédactionnelle sur les 260 fichiers Markdown

Une analyse automatisée de l'ensemble des 260 `.md` révèle une homogénéité rédactionnelle forte, propre à un dépôt GitHub pur :

- **Navigation en-tête et pied de page :** **258 / 260** fichiers débutent en ligne 1 par `🔝 Retour au [Sommaire](/SOMMAIRE.md)` et se terminent par un lien `⏭️` vers la fiche suivante (seuls `README.md` et `SOMMAIRE.md` racine font exception).
- **Absence de métadonnées YAML et de syntaxe Obsidian :** **0 / 260** fichiers avec frontmatter YAML (`---` en ligne 1) ; **0** wikilink `[[...]]` (la seule occurrence de `[[` relevée est l'échappement SQL `LIKE '%[[]Nouveau]%'` dans `03-interrogation-des-donnees-select/02.4-in-between-like.md:927`).
- **Absence d'images locales et de Mermaid :** **0** bloc `mermaid` et **0** image locale (`![]()` n'apparaît que pour les 7 badges shields.io du `README.md` racine).
- **Diagrammes ASCII / Unicode :** **118 / 260** fichiers contiennent des caractères Unicode de dessin de boîte (`U+2500..U+257F`, dont **113** avec cadres/connecteurs `┌`, `└`, `│` et **5** avec filets horizontaux `─`/`═` uniquement) pour modéliser des ERD, des arbres B-Tree, des pipelines d'exécution logique ou des chronologies de verrous.
- **Micro-patterns pédagogiques récurrents :**
  - Comparaisons antinomiques **`❌ Mauvais` / `✅ Bon`** : `❌` présent dans **199** fichiers et `✅` dans **226** fichiers.
  - **Auto-checklists** (`- [ ] ...`) dans **24** fichiers (ex. bilans de modules et sections critiques des chapitres 1, 2, 7, 8).
  - **Synthèses `## Résumé`** présentes dans **162 / 260** fichiers.
  - **Renvois internes** normalisés sous forme `§x.y.z` (notamment dans le glossaire `G-glossaire.md` et les corrigés d'exercices).

### 1.3.2 Cible SQL Server 2022+, conventions et outillage

- **Moteur cible :** `SQL Server 2022+` (Developer gratuit recommandé en local, Express, Standard, Enterprise ou Azure SQL Database).
- **Outillage actualisé (`09-annexes/A-guide-installation.md`) :**
  - **SSMS** (SQL Server Management Studio, Windows) ;
  - **VS Code + extension MSSQL** (explicitement présenté comme successeur officiel d'**Azure Data Studio**, retiré le **28 février 2026**) ;
  - **Docker Linux** via `mcr.microsoft.com/mssql/server:2022-latest` (note explicite sur le retrait d'Azure SQL Edge en septembre 2025) ;
  - `sqlcmd` / `go-sqlcmd`.
- **Conventions T-SQL de référence (`09-annexes/F-mots-cles-et-conventions.md` & `boutique-creation.sql`) :**
  - Nommage en `PascalCase`, noms de tables au **pluriel** (`Clients`, `Produits`, `Employes`, `Commandes`, `LignesCommande`), schéma `dbo` par défaut ;
  - Chaînes Unicode systématiques en `NVARCHAR` avec littéraux `N'...'` ;
  - Contraintes et objets nommés selon les préfixes `PK_`, `FK_`, `UQ_`, `CK_`, `DF_`, `IX_`, `v_`/`vw_`, `usp_` (avec mise en garde explicite contre `sp_` réservé aux procédures système dans `master`), `fn_`, `trg_`.

### 1.3.3 Lacunes critiques identifiées pour la gamification

L'analyse détecte **deux lacunes majeures** dans les sources actuelles du cours pilote :

1. **Absence totale de QCM / quiz interactifs (0 / 260 fichiers) :** Une recherche exhaustive (` ```quiz `, `\bqcm\b`, `\bquiz\b`, `\bquestionnaire\b`) retourne **0 résultat** dans tout le dépôt. L'auto-évaluation repose uniquement sur 24 checklists `- [ ]` passives et sur les 70 exercices corrigés. **M2 (`03-*`) devra donc générer une banque de quiz structurée** (QCM, ordonnancement de clauses, diagnostic SARGability, appariement) pour chaque module.
2. **Couverture lacunaire des indices `💡 Indice` (3 / 70 exercices) :** Bien que `09-annexes/C-exercices/README.md` documente officiellement les 4 marqueurs `📝` (Énoncé), `💡` (Indice), `✅` (Corrigé) et `🧠` (Explication), **seulement 3 exercices sur 70 (`1.1`, `1.6`, `2.5`)** possèdent réellement un bloc `💡 Indice` sur disque (**4,3 %**). **M2 (`04-*`) devra concevoir ou compléter les indices progressifs pour les 67 exercices restants** afin d'alimenter un système d'aide graduée sans pénalisation brutale.

---

## 1.4 Schéma complet de la base `Boutique` et rôle de `WideWorldImporters`

### 1.4.1 Schéma exact de `Boutique` (`09-annexes/B-base-exemple/boutique-creation.sql`)

Le script `boutique-creation.sql` (211 lignes, cible `SQL Server 2022+` / `Azure SQL`) recrée la base `Boutique` depuis `master` et peuple **6 tables relationnelles** totalisant **73 lignes** d'amorçage :

| # | Table | Colonnes & Types SQL exacts | `IDENTITY` & Nullabilité | Contraintes nommées (`PK_`, `FK_`, `UQ_`, `CK_`, `DF_`) | Lignes seed |
|---:|---|---|---|---|---:|
| 1 | `Categories` | `CategorieID INT`, `NomCategorie NVARCHAR(50)` | `CategorieID IDENTITY(1,1)` NOT NULL ; `NomCategorie` NOT NULL | `PK_Categories` (`CategorieID`), `UQ_Categories_Nom` (`NomCategorie`) | **5** (`1..5` : Informatique, Papeterie, Mobilier, Accessoires, Logiciels) |
| 2 | `Produits` | `ProduitID INT`, `NomProduit NVARCHAR(100)`, `CategorieID INT`, `PrixUnitaire DECIMAL(10,2)`, `Stock INT` | `ProduitID IDENTITY(1,1)` NOT NULL ; toutes NOT NULL | `PK_Produits` (`ProduitID`), `CK_Produits_Prix` (`PrixUnitaire > 0`), `DF_Produits_Stock` (`0`), `CK_Produits_Stock` (`Stock >= 0`), `FK_Produits_Categories` → `Categories(CategorieID)` | **15** (`1..15` sur Catégories `1..5` ; prix `4.90`..`899.00` ; stocks `8`..`999`) |
| 3 | `Clients` | `ClientID INT`, `Nom NVARCHAR(50)`, `Prenom NVARCHAR(50)`, `Email NVARCHAR(255)`, `Ville NVARCHAR(100)`, `DateInscription DATE` | `ClientID IDENTITY(1,1)` NOT NULL ; `Ville` **NULL** ; autres NOT NULL | `PK_Clients` (`ClientID`), `UQ_Clients_Email` (`Email`), `DF_Clients_DateInsc` (`CAST(SYSDATETIME() AS DATE)`) | **10** (`1..10` : Paris ×2, Lyon ×2, Marseille, Lille, Toulouse, Nantes, Bordeaux, Nice ; aucun `Ville IS NULL` dans le seed) |
| 4 | `Employes` | `EmployeID INT`, `Nom NVARCHAR(50)`, `Prenom NVARCHAR(50)`, `Fonction NVARCHAR(60)`, `Service NVARCHAR(50)`, `ManagerID INT`, `DateEmbauche DATE`, `Salaire DECIMAL(10,2)` | `EmployeID IDENTITY(1,1)` NOT NULL ; `Fonction`, `Service`, `ManagerID`, `Salaire` **NULL** ; `Nom`, `Prenom`, `DateEmbauche` NOT NULL | `PK_Employes` (`EmployeID`), `CK_Employes_Salaire` (`Salaire > 0`), `FK_Employes_Manager` → `Employes(EmployeID)` (**auto-jointure réflexive**) | **7** (`1..7`, hiérarchie à 3 niveaux) |
| 5 | `Commandes` | `CommandeID INT`, `ClientID INT`, `EmployeID INT`, `DateCommande DATETIME2`, `Statut NVARCHAR(20)` | `CommandeID IDENTITY(1,1)` NOT NULL ; `EmployeID` **NULL** ; autres NOT NULL | `PK_Commandes` (`CommandeID`), `DF_Commandes_Date` (`SYSDATETIME()`), `DF_Commandes_Statut` (`N'En attente'`), `CK_Commandes_Statut` (`IN (N'En attente', N'Validée', N'Expédiée', N'Livrée', N'Annulée')`), `FK_Commandes_Clients` → `Clients(ClientID)`, `FK_Commandes_Employes` → `Employes(EmployeID)` | **12** (`1..12` ; `ClientID` `1..9` uniquement ; `EmployeID` `4` ou `5` sur les 12 lignes) |
| 6 | `LignesCommande` | `LigneCommandeID INT`, `CommandeID INT`, `ProduitID INT`, `Quantite INT`, `PrixUnitaire DECIMAL(10,2)` | `LigneCommandeID IDENTITY(1,1)` NOT NULL ; toutes NOT NULL | `PK_LignesCommande` (`LigneCommandeID`), `CK_Lignes_Quantite` (`Quantite > 0`), `FK_Lignes_Commandes` → `Commandes(CommandeID)`, `FK_Lignes_Produits` → `Produits(ProduitID)`, `UQ_Lignes_CommandeProduit` (`(CommandeID, ProduitID)`) | **24** (sur Commandes `1..12` et Produits `1..15`) |
| **Total** | **6 tables** | **31 colonnes** | **6 `IDENTITY(1,1)`** | **6 PK, 6 FK, 3 UQ, 5 CK, 4 DF** | **73 lignes** |

### 1.4.2 Hiérarchie réflexive `Employes.ManagerID` et cas notables des données d'amorçage

- **Hiérarchie à 3 niveaux (`boutique-creation.sql:151-166`) :**
  - **Niveau 1 (`ManagerID IS NULL`) :** `EmployeID = 1` — Sophie Roussel (`Directrice Générale`, `Direction`, `8500.00`).
  - **Niveau 2 (`ManagerID = 1`) :** `EmployeID = 2` — Marc Faure (`Responsable Ventes`, `Ventes`, `5200.00`) ; `EmployeID = 3` — Julie Girard (`Responsable Logistique`, `Logistique`, `5000.00`).
  - **Niveau 3 (`ManagerID = 2` ou `3`) :** `EmployeID = 4` — Lucas Lambert (`Commercial`, `Ventes`, `3200.00`, mgr `2`) ; `EmployeID = 5` — Léa Mercier (`Commerciale`, `Ventes`, `3100.00`, mgr `2`) ; `EmployeID = 6` — Nicolas Blanc (`Préparateur`, `Logistique`, `2600.00`, mgr `3`) ; `EmployeID = 7` — Chloé Henry (`Magasinière`, `Logistique`, `2550.00`, mgr `3`).
- **Particularités des données seed à anticiper dans les défis SQL :**
  - **Client sans commande :** `ClientID = 10` (`Camille Garcia`, Nice) n'a aucune ligne dans `Commandes` — conçu spécifiquement pour valider `LEFT JOIN` (Ex. `4.2`) et `NOT EXISTS`.
  - **Absence de `EmployeID IS NULL` dans `Commandes` :** Bien que la colonne `EmployeID` soit nullable, les 12 commandes insérées portent toutes `EmployeID = 4` ou `5` ; la requête de l'exercice `3.4` (`WHERE EmployeID IS NULL`) renvoie donc intentionnellement **0 ligne** sur les données initiales.

### 1.4.3 Rôle de `WideWorldImporters` (`09-annexes/B-base-exemple/README.md`)

Avec seulement 73 lignes, `Boutique` ne permet pas d'observer des plans d'exécution significatifs (Index Seek vs Scan, statistiques, fragmentation, Columnstore). `B-base-exemple/README.md` (lignes 79–111) recommande donc de basculer vers la base officielle Microsoft **`WideWorldImporters`** (`> 10 000` lignes, restaurée depuis `WideWorldImporters-Full.bak` avec la version **Standard** si l'instance ne supporte pas In-Memory OLTP ; `07-.../README.md:590` cite également `AdventureWorks`) pour :
- le **Module 7** (indexation, plans d'exécution, Query Store, SARGability) ;
- les sections **§ 8.1–8.3** (XML, JSON, Tables temporelles) et **§ 8.7** (Index Columnstore).

---

## 1.5 Classification exhaustive des 70 exercices (`09-annexes/C-exercices/01..08`)

### 1.5.1 Grille de classification et synthèse quantitative

Les **70 exercices** centralisés dans `09-annexes/C-exercices/01..08.md` sont classés selon **4 catégories d'exécutabilité** déterminantes pour le choix du moteur SQL en M2 (`04-*`) :

- **Classe A — Conceptuel pur (14 ex. / 20,0 %) :** Aucune exécution SQL requise (théorie, modélisation, vrai/faux, appariement, diagnostic d'erreurs ou de plans).
- **Classe B — `SELECT` exécutable sur `Boutique` (23 ex. / 32,9 %) :** Requêtes de lecture directe sur `Boutique`, compatibles avec un moteur SQL Server ou avec un moteur léger navigateur (`sql.js` / SQLite WASM) **uniquement sous réserve de traiter les incompatibilités dialectales T-SQL → SQLite** vérifiées sur **5 solutions** : `3.3` et `5.3` (littéraux Unicode `N'...'` rejetés en SQLite), `3.6` (`SELECT TOP (3)` → `LIMIT 3`), ainsi que `4.3` et `4.4` (concaténation de chaînes `+`, qui produit silencieusement `0` par addition numérique en SQLite → `||`). La CTE récursive `4.8` (`WITH Hierarchie AS (... UNION ALL ...)` sans `RECURSIVE`) s'exécute nativement en SQLite (où `RECURSIVE` est optionnel pour compatibilité SQL Server ; `WITH RECURSIVE` n'est nécessaire que pour la portabilité ANSI/PostgreSQL), `4.9` et `4.10` requièrent SQLite ≥ 3.25 pour `OVER()`, et sur `7.3` la requête anti-pattern de l'énoncé (`YEAR(DateCommande)`) échoue en SQLite tandis que la solution SARGable réussit. Sans pré-processeur/transpileur T-SQL → SQLite borné et testé, les requêtes incompatibles doivent être routées vers le conteneur SQL Server 2022+.
- **Classe C — DDL / DML sur `Boutique` (7 ex. / 10,0 %) :** Mutations de structure ou de données (`CREATE TABLE`, `ALTER TABLE`, `INSERT`, `UPDATE`, `DELETE`) nécessitant une session isolée réinitialisable (`Boutique` éphémère) et des contraintes T-SQL (`IDENTITY(1,1)`, `SYSDATETIME()`, `N'...'`, vérification FK).
- **Classe D — Programmabilité / TCL / Index / Admin / Extensions T-SQL 2022+ (26 ex. / 37,1 %) :** Nécessite un moteur SQL Server authentique (ou une émulation/analyseur statique dédiée en mode dégradé) : `DECLARE`, `IF/ELSE`, `PRINT`, `GO`, `CREATE VIEW`, `CREATE OR ALTER PROCEDURE ... OUTPUT`, `UDF`/`TVF`, `TRIGGER` + table virtuelle `inserted`, `TRY/CATCH`/`ERROR_*`, `TCL`/`@@TRANCOUNT`/`SAVE TRANSACTION`, `NONCLUSTERED INDEX ... INCLUDE`, `BACKUP`/`RESTORE`, `FOR JSON PATH`/`JSON_VALUE`/`OPENJSON`, `FOR XML`, `FOR SYSTEM_TIME AS OF`, `COLUMNSTORE`, `GRANT`/`DENY`/`REVOKE`/`CREATE ROLE`.

| Série | Fichier source | Total | ⭐ | ⭐⭐ | ⭐⭐⭐ | A (Conceptuel) | B (`SELECT`) | C (DDL/DML) | D (T-SQL 2022+ / Admin) | `💡 Indice` présents |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **C.1** | `01-introduction.md` | **6** | 2 | 3 | 1 | 6 | 0 | 0 | 0 | **2** (`1.1`, `1.6`) |
| **C.2** | `02-ddl-dml.md` | **9** | 4 | 4 | 1 | 2 | 0 | 7 | 0 | **1** (`2.5`) |
| **C.3** | `03-select.md` | **11** | 3 | 5 | 3 | 0 | 11 | 0 | 0 | **0** |
| **C.4** | `04-requetage-avance.md` | **10** | 1 | 3 | 6 | 0 | 10 | 0 | 0 | **0** |
| **C.5** | `05-programmabilite.md` | **10** | 1 | 4 | 5 | 0 | 1 | 0 | 9 | **0** |
| **C.6** | `06-transactions.md` | **7** | 1 | 2 | 4 | 3 | 0 | 0 | 4 | **0** |
| **C.7** | `07-performance.md` | **9** | 1 | 6 | 2 | 3 | 1 | 0 | 5 | **0** |
| **C.8** | `08-sujets-complementaires.md` | **8** | 0 | 5 | 3 | 0 | 0 | 0 | 8 | **0** |
| **Total** | **8 fichiers** | **70** | **13** | **32** | **25** | **14 (20,0 %)** | **23 (32,9 %)** | **7 (10,0 %)** | **26 (37,1 %)** | **3 (4,3 %)** |

### 1.5.2 Référentiel complet des 70 exercices (`1.1` à `8.8`)

| ID | Titre exact (`09-annexes/C-exercices/`) | Diff. | Marqueurs | Tables `Boutique` ciblées | Classe | Particularités dialectales T-SQL & anomalies de données |
|---|---|---|---|---|---|---|
| **1.1** | Données vs informations | ⭐ | 📝 💡 ✅ 🧠 | — | **A** | Conceptuel pur (classification donnée brute vs information) |
| **1.2** | Identifier des entités | ⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (modélisation médiathèque : entités + attributs) |
| **1.3** | Types de relations | ⭐⭐ | 📝 ✅ 🧠 | — *(évoque Client/Commande/Produit)* | **A** | Conceptuel pur (cardinalités 1:1, 1:N, N:M) |
| **1.4** | SGBD vs SGBDR | ⭐⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (Vrai/Faux SGBD vs SGBDR) |
| **1.5** | Clé primaire et clé étrangère | ⭐⭐ | 📝 ✅ 🧠 | `Commandes`, `Clients` *(réf. concept.)* | **A** | Conceptuel pur (`PK`, `FK`, intégrité référentielle `FK_Commandes_Clients`) |
| **1.6** | Modélisation | ⭐⭐⭐ | 📝 💡 ✅ 🧠 | — | **A** | Conceptuel pur (résolution N:M via table de jonction `Inscriptions` à PK composite) |
| **2.1** | CREATE TABLE avec contraintes | ⭐ | 📝 ✅ 🧠 | Nouvelle table `Fournisseurs` | **C** | DDL T-SQL (`IDENTITY(1,1)`, `PRIMARY KEY`, `UNIQUE`, `NVARCHAR`, `DEFAULT (N'France')`) |
| **2.2** | ALTER TABLE | ⭐ | 📝 ✅ 🧠 | `Produits` | **C** | DDL T-SQL (`ALTER TABLE ... ADD DateAjout DATE NOT NULL DEFAULT (CAST(SYSDATETIME() AS DATE))`) |
| **2.3** | INSERT simple | ⭐ | 📝 ✅ 🧠 | `Clients` | **C** | DML (`INSERT INTO ... VALUES` avec littéraux `N'...'`) |
| **2.4** | INSERT multiple | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **C** | DML (`INSERT INTO ... VALUES` multi-lignes avec `N'...'`) |
| **2.5** | UPDATE ciblé | ⭐⭐ | 📝 💡 ✅ 🧠 | `Produits` | **C** | DML (`UPDATE ... SET ... WHERE`, `N'...'`) |
| **2.6** | UPDATE de masse maîtrisé | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **C** | DML (`UPDATE ... SET PrixUnitaire = PrixUnitaire * 1.10 WHERE CategorieID = 1`) |
| **2.7** | DELETE et intégrité référentielle | ⭐⭐⭐ | 📝 ✅ 🧠 | `Commandes`, `LignesCommande` | **C** | DML + test FK (`DELETE` direct sur `Commandes` échoue via `FK_Lignes_Commandes` → suppression enfant puis parent) |
| **2.8** | Comprendre les contraintes | ⭐⭐ | 📝 ✅ 🧠 | `Produits`, `Clients` | **A** | Conceptuel / diagnostic d'échec (`CK_Produits_Prix`, `UQ_Clients_Email`) |
| **2.9** | DELETE vs TRUNCATE | ⭐ | 📝 ✅ 🧠 | `Produits` *(réf. `LignesCommande`)* | **A** | Conceptuel pur (comparaison `DELETE`/`TRUNCATE` + blocage FK sur `Produits`) |
| **3.1** | SELECT et alias | ⭐ | 📝 ✅ 🧠 | `Produits` | **B** | `SELECT ... AS` standard |
| **3.2** | WHERE et comparaison | ⭐ | 📝 ✅ 🧠 | `Produits` | **B** | `SELECT ... WHERE PrixUnitaire > 100` standard |
| **3.3** | IN, BETWEEN, LIKE | ⭐⭐ | 📝 ✅ 🧠 | `Clients`, `Produits` | **B** | 3 requêtes `IN`, `BETWEEN`, `LIKE` avec littéraux `N'...'` |
| **3.4** | Gestion des NULL | ⭐⭐ | 📝 ✅ 🧠 | `Commandes` | **B** | `IS NULL` (**anomalie/cas seed : renvoie 0 ligne** car aucune commande n'a `EmployeID IS NULL`) + question `= NULL` |
| **3.5** | ORDER BY | ⭐ | 📝 ✅ 🧠 | `Produits` | **B** | `ORDER BY ... DESC` standard |
| **3.6** | TOP | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **B** | Dialecte T-SQL `SELECT TOP (3) ... ORDER BY` (vs ANSI `FETCH FIRST` / SQLite `LIMIT`) |
| **3.7** | Fonctions d'agrégation | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **B** | `COUNT(*)`, `AVG`, `MIN`, `MAX` standard |
| **3.8** | GROUP BY | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **B** | `GROUP BY CategorieID` + `ORDER BY` standard |
| **3.9** | HAVING | ⭐⭐⭐ | 📝 ✅ 🧠 | `Produits` | **B** | `GROUP BY` + `HAVING COUNT(*) >= 3` standard |
| **3.10** | DISTINCT et combinaison | ⭐⭐⭐ | 📝 ✅ 🧠 | `Clients` | **B** | `SELECT DISTINCT ... WHERE Ville IS NOT NULL ORDER BY` standard |
| **3.11** | Défi de synthèse *(titre : `Défi de synthèse`)* | ⭐⭐⭐ | 📝 ✅ 🧠 | `Clients` | **B** | `WHERE` + `GROUP BY` + `COUNT(*)`/`MIN()` + `HAVING` + `ORDER BY` (§ 3.5.3) |
| **4.1** | INNER JOIN | ⭐ | 📝 ✅ 🧠 | `Produits`, `Categories` | **B** | `INNER JOIN` standard |
| **4.2** | LEFT JOIN | ⭐⭐ | 📝 ✅ 🧠 | `Clients`, `Commandes` | **B** | `LEFT JOIN` + `COUNT(cmd.CommandeID)` + `GROUP BY` (`ClientID = 10` retourne `0`) |
| **4.3** | Jointure à plusieurs tables | ⭐⭐⭐ | 📝 ✅ 🧠 | `Commandes`, `Clients`, `LignesCommande`, `Produits` | **B** | Chaîne de 3 `JOIN` ; concaténation T-SQL `+` (`cl.Nom + ' ' + cl.Prenom`) |
| **4.4** | Auto-jointure (self-join) | ⭐⭐⭐ | 📝 ✅ 🧠 | `Employes` | **B** | `LEFT JOIN` réflexif (`ManagerID`) ; concaténation T-SQL `+` |
| **4.5** | Sous-requête scalaire | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **B** | Sous-requête scalaire `AVG` dans `WHERE` standard |
| **4.6** | EXISTS | ⭐⭐⭐ | 📝 ✅ 🧠 | `Clients`, `Commandes` | **B** | Sous-requête corrélée `WHERE EXISTS (SELECT 1 ...)` standard |
| **4.7** | CTE pour la lisibilité | ⭐⭐ | 📝 ✅ 🧠 | `LignesCommande` | **B** | CTE `WITH ... AS` + `SUM`/`GROUP BY` |
| **4.8** | CTE récursive (hiérarchie) | ⭐⭐⭐ | 📝 ✅ 🧠 | `Employes` | **B** | CTE récursive T-SQL `WITH Hierarchie AS (... UNION ALL ...)` (**sans mot-clé `RECURSIVE`**) |
| **4.9** | Fonctions de classement | ⭐⭐⭐ | 📝 ✅ 🧠 | `Produits` | **B** | Fenêtrage `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)` |
| **4.10** | Agrégat analytique (total cumulé) | ⭐⭐⭐ | 📝 ✅ 🧠 | `LignesCommande` | **B** | Fenêtrage `SUM(...) OVER (ORDER BY LigneCommandeID ROWS UNBOUNDED PRECEDING)` |
| **5.1** | Variables | ⭐ | 📝 ✅ 🧠 | `Produits` | **D** | T-SQL `DECLARE @prixMoyen`, `SELECT @var = ...`, `PRINT`, `CAST`, `N'...'` |
| **5.2** | IF / ELSE | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | T-SQL `IF (SELECT COUNT(*) ...) > 10 PRINT ... ELSE PRINT ...` |
| **5.3** | CASE | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **B** | `SELECT ... CASE WHEN ... END` exécutable sur `Boutique` (`N'...'`) |
| **5.4** | Vue | ⭐⭐ | 📝 ✅ 🧠 | `Commandes`, `Clients`, `LignesCommande`, `Produits` | **D** | DDL/T-SQL `CREATE VIEW v_DetailCommandes AS ... GO`, concaténation `+` |
| **5.5** | Procédure stockée avec paramètre | ⭐⭐⭐ | 📝 ✅ 🧠 | `Commandes` | **D** | T-SQL `CREATE OR ALTER PROCEDURE usp_CommandesParClient`, `SET NOCOUNT ON`, `EXEC` |
| **5.6** | Procédure avec paramètre OUTPUT | ⭐⭐⭐ | 📝 ✅ 🧠 | `LignesCommande` | **D** | T-SQL `CREATE OR ALTER PROCEDURE`, paramètre `OUTPUT`, `DECLARE`, `EXEC ... OUTPUT`, `PRINT` |
| **5.7** | Fonction scalaire | ⭐⭐ | 📝 ✅ 🧠 | — *(appel scalaire)* | **D** | T-SQL `CREATE OR ALTER FUNCTION fn_MontantLigne`, appel `dbo.fn_MontantLigne(...)` |
| **5.8** | Fonction table en ligne (TVF) | ⭐⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | T-SQL `CREATE OR ALTER FUNCTION ... RETURNS TABLE AS RETURN (...)` |
| **5.9** | Trigger AFTER | ⭐⭐⭐ | 📝 ✅ 🧠 | `LignesCommande`, `Produits` | **D** | T-SQL `CREATE OR ALTER TRIGGER trg_MajStock ON LignesCommande AFTER INSERT`, table `inserted`, `UPDATE ... FROM ... JOIN` |
| **5.10** | Gestion d'erreurs TRY/CATCH | ⭐⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | T-SQL `BEGIN TRY ... END TRY BEGIN CATCH ... ERROR_MESSAGE() ... ERROR_NUMBER() ... PRINT` |
| **6.1** | Transaction validée | ⭐ | 📝 ✅ 🧠 | `Produits` | **D** | TCL `BEGIN TRANSACTION ... UPDATE ... COMMIT TRANSACTION` |
| **6.2** | ROLLBACK | ⭐⭐ | 📝 ✅ 🧠 | `Clients` *(note FK)* | **D** | TCL `BEGIN TRANSACTION ... DELETE ... ROLLBACK TRANSACTION` (**anomalie seed : échoue tel quel** sur `Boutique` à cause de `FK_Commandes_Clients` si l'on cible un client ayant des commandes ; nécessite `ClientID = 10` ou suppression préalable) |
| **6.3** | Atomicité d'une opération métier | ⭐⭐⭐ | 📝 ✅ 🧠 | `LignesCommande`, `Produits` | **D** | T-SQL `BEGIN TRY` + `BEGIN TRANSACTION` + `COMMIT` + `CATCH` + `IF @@TRANCOUNT > 0 ROLLBACK` |
| **6.4** | Point de sauvegarde (SAVE TRANSACTION) | ⭐⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | TCL T-SQL `SAVE TRANSACTION pt1` / `ROLLBACK TRANSACTION pt1` (spécifique SQL Server vs `SAVEPOINT`) |
| **6.5** | Comprendre ACID | ⭐⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (appariement 4 situations ↔ Atomicité/Cohérence/Isolation/Durabilité) |
| **6.6** | Niveaux d'isolation (conceptuel) | ⭐⭐⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (*non-repeatable read* ↔ `REPEATABLE READ`) |
| **6.7** | Deadlock (conceptuel) | ⭐⭐⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (interblocage, choix de victime, erreur `1205`, stratégie de retry) |
| **7.1** | Créer un index non-cluster | ⭐ | 📝 ✅ 🧠 | `Commandes` | **D** | DDL T-SQL `CREATE NONCLUSTERED INDEX IX_Commandes_ClientID ON Commandes (ClientID)` |
| **7.2** | Index composite et ordre des colonnes | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | DDL T-SQL `CREATE NONCLUSTERED INDEX IX_Produits_Cat_Prix ON Produits (CategorieID, PrixUnitaire)` |
| **7.3** | SARGability | ⭐⭐⭐ | 📝 ✅ 🧠 | `Commandes` | **B** | Réécriture `SELECT` SARGable (`DateCommande >= '2025-01-01' AND DateCommande < '2026-01-01'`) |
| **7.4** | Index couvrant (INCLUDE) | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | DDL T-SQL `CREATE NONCLUSTERED INDEX ... INCLUDE (NomProduit, PrixUnitaire)` |
| **7.5** | Seek vs Scan (conceptuel) | ⭐⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (`Index Seek` vs `Index Scan` dans un plan d'exécution) |
| **7.6** | Éviter SELECT * | ⭐⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (bande passante, index couvrant, couplage schéma) |
| **7.7** | Sauvegarde complète | ⭐⭐ | 📝 ✅ 🧠 | `Boutique` *(base)* | **D** | Admin T-SQL `BACKUP DATABASE Boutique TO DISK = ... WITH INIT, COMPRESSION, CHECKSUM, STATS = 10` |
| **7.8** | Séquence de restauration | ⭐⭐⭐ | 📝 ✅ 🧠 | `Boutique` *(base)* | **D** | Admin T-SQL `RESTORE DATABASE ... WITH NORECOVERY, REPLACE` + `RESTORE LOG ... WITH RECOVERY` |
| **7.9** | Modèle de récupération (conceptuel) | ⭐⭐ | 📝 ✅ 🧠 | — | **A** | Conceptuel pur (croissance du journal en mode `FULL` sans `BACKUP LOG` vs `SIMPLE`) |
| **8.1** | Générer du JSON (FOR JSON) | ⭐⭐ | 📝 ✅ 🧠 | `Categories` | **D** | T-SQL 2016+ `SELECT ... FROM Categories FOR JSON PATH` |
| **8.2** | Extraire d'un JSON (JSON_VALUE) | ⭐⭐ | 📝 ✅ 🧠 | — *(variable `@j`)* | **D** | T-SQL 2016+ `DECLARE @j ... SELECT JSON_VALUE(@j, '$.ville')` |
| **8.3** | OPENJSON | ⭐⭐⭐ | 📝 ✅ 🧠 | — *(variable `@produits`)* | **D** | T-SQL 2016+ `DECLARE @produits ... FROM OPENJSON(@produits) WITH (...)` |
| **8.4** | Générer du XML (FOR XML) | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | T-SQL `FOR XML PATH('Produit'), ROOT('Produits')` |
| **8.5** | Table temporelle (conceptuel + requête) | ⭐⭐⭐ | 📝 ✅ 🧠 | `Produits` *(hypothétique)* | **D** | T-SQL 2016+ `FOR SYSTEM_TIME AS OF '...'` (**anomalie/prérequis : suppose `SYSTEM_VERSIONING = ON`**, non activé sur `Boutique` par défaut) |
| **8.6** | Index columnstore | ⭐⭐ | 📝 ✅ 🧠 | `LignesCommande` | **D** | DDL T-SQL 2016+ `CREATE NONCLUSTERED COLUMNSTORE INDEX NCCI_Lignes ON LignesCommande (...)` |
| **8.7** | Sécurité : GRANT / DENY / REVOKE | ⭐⭐ | 📝 ✅ 🧠 | `Produits` | **D** | DCL T-SQL `GRANT SELECT` / `DENY DELETE` / `REVOKE SELECT` (suppose l'utilisateur `analyste`) |
| **8.8** | Rôle de base de données | ⭐⭐⭐ | 📝 ✅ 🧠 | `Produits`, `Categories` | **D** | DCL T-SQL `CREATE ROLE lecteurs_catalogue`, `GRANT`, `ALTER ROLE ... ADD MEMBER analyste` |

---

# Partie 2 — Analyse des autres cours de `/run/media/alone/Data/projects/e-learning` & compatibilité multi-cours (F2 / AC2)

## 2.1 Recensement complet des 8 autres cours et de `Docker_Note.md`

### 2.1.1 Inventaire comparatif des 10 entrées racine

Le répertoire `/run/media/alone/Data/projects/e-learning` contient exactement **10 entrées** à sa racine (9 dossiers de cours + 1 fichier Markdown autonome) :

| Entrée racine | Famille | Fichiers (hors `.git`) | `.md` | Extensions (hors `.md`) | Structure de premier niveau | Cadence chapitres / parties | TPs / Ateliers / Projets / Évaluations |
|---|---|---:|---:|---|---|---|---|
| `C#/` | **A** | **178** | 104 | `.csproj` (34), `.cs` (34), `.sql` (2), `.resx` (2), `.zip` (1), `.txt` (1) | 9 dossiers (`00 - Sommaire`..`08 - Ressources et laboratoires`), 3 fichiers (`00 - Accueil.md`, `01 - Tableau de bord.md`, `C#.zip`) | 32 chapitres / 4 parties | Ateliers en callouts inline + 16 consolidation + 19 jalons Helpdesk + 1 projet final |
| `SQL Server/` | **A** | **165** | 81 | `.sql` (83), `.csv` (1) | 9 dossiers (`01 - Fondamentaux`..`09 - Ressources et laboratoires`), 2 fichiers (`00 - Accueil.md`, `01 - Tableau de bord.md`) | 32 chapitres / 5 parties | Ateliers en callouts inline (`247` `[!question]`) + 12 consolidation + 24 jalons fil rouge + 1 projet final |
| `SSIS/` | **A** | **541** | 418 | `.sql` (81), `.csv` (39), `.cs` (3) | 11 dossiers (`01`..`05`, `06 - Projets de consolidation`, `06 - Projets et défis`, `07 - Projet fil rouge`, `07 - Ressources`, `08 - Références et annexes`, `09 - Ressources et laboratoires`), 7 fichiers racine | 30 chapitres / 5 parties *(Ch 01–03 dupliqués)* | 18 ateliers inline (Ch 01–03) + 162 `Ateliers/` + 162 `Corrigés/` (Ch 04–30) = 180 ateliers ; projets dupliqués Lot 1 / v3 |
| `Blazor/` | **B** | **570** | 462 | `.razor` (40), `.cs` (32), `.txt` (13), `.json` (9), `.css` (5), `.csv` (3), sans ext. (2), `.svg` (1), `.sql` (1), `.js` (1), `.yml` (1) | 7 dossiers (`01`..`05`, `80 - Projets`, `90 - Ressources`), 5 fichiers (`00 - Accueil.md`, `01 - Tableau de bord.md`, `02 - Programme.md`, `03 - Guide de travail.md`, `README.md`) | 30 chapitres / 5 parties / 10 lots | 180 TP + 180 Corrigés + 5 projets (`Quote Builder`..`Application autonome` + fil rouge `CarnetDev V1..V4`) |
| `Developpeur agnostique/` | **B** | **589** | 486 | `.py` (46), `.mjs` (26), `.json` (8), `.js` (5), `.cs` (4), `.go` (4), `.csproj` (2), sans ext. (2), `.yaml` (2), `.mod` (2), `.yml` (1), `.sql` (1) | 8 dossiers (`Partie 01`..`05`, `Evaluations`, `Projets`, `Ressources`), 3 fichiers (`00 - Accueil.md`, `01 - Tableau de bord.md`, `02 - Programme.md`) | 30 chapitres / 5 parties / 10 lots | 180 TP + 180 Corrigés (`ChXX - TP/Corrige TP 01..06.md`) + 10 Évaluations `/20` (20 fichiers) + 5 projets |
| `JavaScript/` | **B** | **1 074** | 536 | `.js` (265), `.mjs` (149), `.html` (90), `.css` (11), `.cjs` (11), `.json` (4), sans ext. (3), `.example` (2), `.svg` (1), `.yaml` (1), `.yml` (1) | 7 dossiers (`01`..`05`, `Projets`, `Ressources`), 5 fichiers (`00 - Accueil.md`, `01 - Tableau de bord.md`, `02 - Programme.md`, `03 - Guide de travail.md`, `README.md`) | 30 chapitres / 5 parties / 10 lots | 180 TP + 180 Corrigés + 30 `03 - Bilan et validation.md` + 5 projets (`01 - TaskLite`..`05 - Projet autonome`) |
| `React/` | **B** | **771** | 547 | `.tsx` (53), `.jsx` (43), `.ts` (28), `.mjs` (22), `.json` (20), `.css` (19), sans ext. (14), `.html` (11), `.js` (8), `.yml` (2), `.example` (1), `.mts` (1), `.vite` (1), `.conf` (1) | 7 dossiers (`01`..`05`, `Projets`, `Ressources`), 5 fichiers (`00 - Accueil.md`, `01 - Tableau de bord.md`, `02 - Programme.md`, `03 - Guide de travail.md`, `README.md`) | 30 chapitres / 5 parties / 10 lots | 180 TP + 180 Corrigés + 30 `03 - Bilan et validation.md` + 5 projets (`01 - TaskFlow`..`05 - Projet autonome`) |
| `Rust & Dioxus/` | **B** | **515** | 515 | *(aucune — 100 % `.md`)* | 8 dossiers (`Partie 01`..`05`, `Evaluations`, `Projets`, `Ressources`), 3 fichiers (`00 - Accueil.md`, `01 - Tableau de bord.md`, `02 - Programme.md`) | 30 chapitres / 5 parties / 10 lots | 180 TP + 180 Corrigés + 30 `QCM Chapitre XX.md` + 10 `Evaluations` + 5 projets (spec + piste) |
| `formation-ms-sql-server-tsql/` | **C** | **262** | 260 | `.sql` (1 : `boutique-creation.sql`), sans ext. (1 : `LICENSE`) | 9 dossiers (`01-`..`08-`, `09-annexes`), 3 fichiers (`LICENSE`, `README.md`, `SOMMAIRE.md`) | 8 modules (51 sections, 182 sous-sections) + `09-annexes/` (A–H) | 70 exercices centralisés dans `09-annexes/C-exercices/01..08` |
| `Docker_Note.md` | **Hors-famille** | **1** | 1 | — | Fichier autonome à la racine (2 769 octets, 132 lignes) | — | Aide-mémoire CLI Docker (4 sections `bash`, lien non résolu `[[DDEV]]` à la ligne 132) |

### 2.1.2 Conventions syntaxiques mesurées sur l'ensemble des fichiers Markdown

| Cours | Frontmatter YAML | `[[Wikilinks]]` | `dataviewjs` | Tags `#suivi-*` | Tâches `- [ ]` | Callouts Obsidian `[!type]` & HTML | Blocs ```` ```quiz ```` |
|---|---:|---:|---:|---|---:|---|---:|
| `C#` | **73 / 104** (`title`, `type`, `tags`, `parcours`, `ordre`, `obligatoire`, `debloque_apres`) | **98 / 104** | **1** (`01 - Tableau de bord.md:13-90`) | `#suivi-csharp-fondamentaux` (18), `-collections` (16), `-poo` (17), `-apps-v1` (22) | **68 / 104** | `tip` (156), `success` (123), `question` (111), `info` (46), `warning` (11), `abstract` (4), `note` (3), `important` (2) | 0 |
| `SQL Server` | **81 / 81** (`title`, `type`, `parcours`, `tags`, `partie`, `ordre`, `obligatoire`, `prerequis`) | **81 / 81** | **1** (`01 - Tableau de bord.md:15-90`) | `#suivi-sql-server-lbd` (71) | **69 / 81** | `tip` (280), `success` (279), `question` (247), `info` (62), `warning` (27), `important` (12), `note` (10), `danger` (4), `abstract` (1) | 0 |
| `SSIS` | **392 / 418** (2 schémas : `type/parcours/partie/ordre/obligatoire` vs `title/formation/suivi_parcours/tags`) | **398 / 418** | **2** (`01 - Tableau de bord.md` & `Tableau de bord.md`) | `#suivi-ssis-v3` (182), `#suivi-ssis-lbd` (10) | **179 / 418** | `tip` (45), `success` (42), `question` (36), `info` (9), `warning` (7) + `<details><summary>` (Ateliers Ch 04–30) | 0 |
| `Blazor` | **431 / 462** (`type`, `parcours`, `tags`, `chapitre`, `atelier`, `lot`, `partie`, `etat`, `numero`, `statut`, `projet`, `version`, `suivi_parcours`) | **438 / 462** | **0** | `#suivi-blazor-v1` (181), `#suivi-blazor-projets` (4) | **128 / 462** | `{}` (aucun callout Obsidian `[!...]`) | 0 |
| `Developpeur agnostique` | 0 / 486 | **484 / 486** | 0 | Aucun | **357 / 486** | `{}` | 0 |
| `JavaScript` | 0 / 536 | **480 / 536** | 0 | Aucun | **216 / 536** | `tip` (72), `success` (6 — uniquement Ch 01–06 `03 - Bilan et validation.md`) | 0 |
| `React` | 0 / 547 | **436 / 547** | 0 | Aucun | **240 / 547** | `{}` | 0 |
| `Rust & Dioxus` | 0 / 515 | **483 / 515** | 0 | Aucun | **191 / 515** | `warning` (100), `success` (51), `answer` (47), `tip` (45), `info` (36), `abstract` (31), `important` (20), `question` (18), `note` (4) | **24** (Ch 01–24) |
| `formation-ms-sql-server-tsql` | 0 / 260 | **0 / 260** | 0 | Aucun | **24 / 260** | `{}` | 0 |

---

## 2.2 Taxonomie en 3 familles et particularités / anomalies à gérer

L'analyse structurelle et syntaxique regroupe les 9 cours en **3 familles distinctes** :

### 2.2.1 Famille A — Vaults DataviewJS LBD (`C#`, `SQL Server`, `SSIS`)

- **Principes communs :** Coffres Obsidian centrés sur l'approche *Learning-by-Doing* (`LBD`), pilotés par un tableau de bord `dataviewjs` (`01 - Tableau de bord.md`), un frontmatter YAML riche (`parcours`, `type`, `ordre`, `obligatoire`, `prerequis` ou `debloque_apres`), des ateliers embarqués dans le fichier chapitre via des callouts repliables imbriqués (`> [!question]- Atelier` → `> > [!tip]- Indice facultatif` → `> > [!success]- Corrigé expliqué`), une section `Vérifier ses acquis`, un `Projet fil rouge` jalonné et des projets de consolidation facultatifs.
- **Spécificités par cours :**
  - **`C#/` :** `01 - Tableau de bord.md:13-90` agrège 4 parcours (`fondamentaux-csharp`, `collections-csharp`, `csharp-poo`, `csharp-applications-v1`) en **52 validations obligatoires** (`32` cours + `19` jalons Helpdesk + `1` projet final) et **16 projets de consolidation**. **Anomalie à ignorer :** présence de l'archive `C#/C#.zip` (187 783 octets, **150 entrées ZIP**) à la racine du cours.
  - **`SQL Server/` :** `01 - Tableau de bord.md:15-90` suit le tag `#suivi-sql-server-lbd` (`32` chapitres + `24` jalons + `1` projet final = **57 obligatoires** + **12** optionnels) avec ordonnancement par `prerequis + 0.5`. S'appuie sur `AdventureWorks2025`, `LBD_GestionCommerciale` et `AdventureWorksDW2025`.
  - **`SSIS/` — Anomalie critique de double génération (Lot-1 vs v3) :**
    - Coexistence de **deux jeux de fichiers racine** : Lot-1 (`00 - Accueil.md`, `01 - Tableau de bord.md`) et v3 (`Accueil.md`, `Programme.md`, `Tableau de bord.md`, `Guide du laboratoire.md`, `À propos de la formation.md`).
    - Coexistence de **deux tableaux de bord `dataviewjs` incompatibles** : `01 - Tableau de bord.md` (`#suivi-ssis-lbd`, 6 éléments du Lot-1 uniquement : Ch 01–03 + 2 jalons + 1 projet d'audit) vs `Tableau de bord.md` (`#suivi-ssis-v3`, **180 ateliers répartis sur 30 chapitres**).
    - **Duplication hybride des chapitres 01–03 :** Dans `01 - Fondamentaux et premiers packages/`, les chapitres 01 à 03 existent à la fois en fichiers plats (`Chapitre 01..03 - *.md` avec liens Lot-1 `[[00 - Accueil]]` et tag `#suivi-ssis-lbd`) **et** en dossiers (`01 - Comprendre ETL et SSIS/Chapitre 01 - *.md`, etc., qui embarquent déjà exactement les **6 callouts `> [!question]-`** et les liens v3 `[[Accueil]]`, `[[Programme]]`, `[[Tableau de bord]]`), alors que les chapitres 04 à 30 existent uniquement en dossiers (`XX - <Titre>/`) avec `Ateliers/` + `Corrigés/` et utilisent des balises HTML `<details><summary>Indice</summary>` à la place de `> [!tip]-`.
    - **Dossiers racine redondants :** `06 - Projets de consolidation/` vs `06 - Projets et défis/`, `07 - Projet fil rouge/` vs `06 - Projets et défis/04 - Projet fil rouge/`, et `07 - Ressources/` vs `09 - Ressources et laboratoires/`.

### 2.2.2 Famille B — Vaults 30 chapitres / 10 lots (`Blazor`, `Developpeur agnostique`, `JavaScript`, `React`, `Rust & Dioxus`)

- **Principes communs :** Macro-architecture rigoureusement identique : **5 parties × 6 chapitres = 30 chapitres**, découpés en **10 lots** de 3 chapitres, **180 TP + 180 Corrigés** (6 TP par chapitre) et **5 projets** (1 par partie). Navigation par `[[wikilinks]]` et suivi statique par cases `- [ ]` dans `01 - Tableau de bord.md`.
- **Nuances exactes vérifiées par cours :**
  - **`Blazor/` :** Contrairement aux 4 autres cours de la famille B, `Blazor/` embarque un frontmatter YAML complet (**431 / 462 fichiers**) et des tags `#suivi-blazor-v1` (181) / `#suivi-blazor-projets` (4), tout en gardant **0 `dataviewjs`** (cases statiques dans `01 - Tableau de bord.md`). Le projet fil rouge **`CarnetDev V1..V4`** est imbriqué directement dans des TP jalons (`TP 03.06`, `TP 06.06`, etc.) en plus des 5 projets de `80 - Projets/`.
  - **`JavaScript/` et `React/` :** Structuration homogène en 6 composants par chapitre (`00 - Parcours.md`, `01 - Cours.md`, `02 - Demonstration.md`, `03 - Bilan et validation.md`, `TP/`, `Corriges/`, plus `Code/` sous `JavaScript/`). **Nuance critique vérifiée sur disque :** dans `JavaScript/`, le bloc `Questions flash (sans ouvrir le cours)` + `> [!success]- Réponses` n'existe **que dans la Partie 1 (`01 - Fondamentaux`, Ch 01–06 = 6 / 30 chapitres)** ; les chapitres 07–30 de `JavaScript/` et **30 / 30 chapitres de `React/`** n'ont ni `Questions flash` ni callout `[!success]`, mais des checklists `"Ce que tu dois savoir expliquer"` / `"Savoir faire sans notes"` et un `"Défi de sortie"` / `"Recette"`.
  - **`Rust & Dioxus/` :** 100 % `.md` (515 fichiers). Contient 30 fichiers `QCM Chapitre XX.md` mais scindés en **deux syntaxes incompatibles** :
    - **Ch 01–24 (24 fichiers) :** Blocs **Better Quiz Box** (```` ```quiz ````, `<!-- id: rust0101 -->`, `[ ]` distracteur, `[c]` bonne réponse, `[h]` indice) ;
    - **Ch 25–30 (6 fichiers, Partie 05) :** Checklists natives `- [ ] A./B./C.` suivies de callouts `> [!answer]- Correction N`.
  - **Évaluations de palier (`Evaluations/`, barèmes `/20` et `/100`) :** Présentes dans `Developpeur agnostique/` (10 paires `Lot XX - Evaluation.md` + `Corrige`, exercices A–D sur **20 points** avec seuils `16–20/20`, `12–15/20`, `<12/20`) et `Rust & Dioxus/` (10 fichiers hétérogènes : `Evaluation du lot 01.md` sur **`/20`** [`Épreuve A — Connaissances (10 points)` + `Épreuve B — Programme autonome (10 points)` + `> [!success]- Pistes de correction`] ; `Evaluation du lot 02.md` sur **`/20`** [`A (6 pts) / B (10 pts) / C (4 pts)` + `> [!success]-`] ; `Lots 03–04` sur **`/100`** [`Lot 03` `20/40/20/20` sans `[!success]`, `Lot 04` `30/30/40` avec `> [!success]-`] ; et `Evaluation Lot 05..10 - Chapitres XX a YY.md` [6/10 fichiers] notés sur **`100 points`** sans `[!success]`, dont `Lots 05–06` en `Partie A / A (30 pts) + Partie B / B (70 pts)`, `Lots 07–08` sur `/100`, et `Lots 09–10` sur `/100` avec `> [!answer]-`).

### 2.2.3 Famille C — Repo GitHub Markdown (`formation-ms-sql-server-tsql`) & Note autonome (`Docker_Note.md`)

- **Famille C (`formation-ms-sql-server-tsql`) :** Contraste total avec les familles A et B : zéro frontmatter YAML, zéro `[[wikilink]]`, zéro callout `[!...]`, zéro bloc ```` ```quiz ````, liens mixtes **relatifs et racine-relatifs GitHub** (`/SOMMAIRE.md`), architecture à 3 niveaux (`Module → Section → Sous-section`), et **exercices externalisés** dans `09-annexes/C-exercices/` (`70` exercices avec marqueurs emoji `⭐`/`📝`/`💡`/`✅`/`🧠`).
- **Note autonome (`Docker_Note.md`) :** Fichier isolé de 132 lignes à la racine, contenant 4 sections d'aide-mémoire Docker CLI et se terminant par un wikilink orphelin `[[DDEV]]` (ligne 132) sans fichier cible dans le dépôt.

---

## 2.3 Principes d'architecture pour la compatibilité multi-cours (Contrat `M1 → M2`)

Pour que l'application ReactJS + TailwindCSS conçue en M2 (`02-plan-architecture-react-tailwind.md`) puisse accueillir `formation-ms-sql-server-tsql` comme cours pilote puis absorber les 8 autres cours sans réécriture de l'interface, elle doit reposer sur les **5 piliers architecturaux** suivants :

### 2.3.1 Modèle canonique `CourseManifest`

Tout cours ingéré est normalisé dans un graphe canonique unique (sans présumer d'une implémentation spécifique) :

- **`Course`** : `id`, `slug`, `title`, `family` (`A_DATAVIEW_LBD` | `B_VAULT_30CH` | `C_GITHUB_REPO`), `executionProfiles[]`, `trackingMode`, `modules[]`, `projects[]`, `evaluations[]`, `resources[]`.
- **`Module` (Module / Partie)** : `id`, `order`, `title`, `priorityTier?` (supporte les 4 niveaux modulaires du Module 8 T-SQL : `Haute` / `Moyenne` / `Conceptuelle` / `Spécialisée`, ainsi que `Partie 01..05` des familles A et B), `isSequential`, `chapters[]`.
- **`Chapter` (Chapitre / Section)** : `id`, `order`, `title`, `prerequisites[]`, `unlockAfter?`, `lessons[]`, `activities[]`, `completionMarker?`.
- **`Activity` (union discriminée par `kind`)** :
  - `lesson` : fiche de cours, démonstration ou sous-section `.md` ;
  - `atelier` : atelier inline `> [!question]-` (Famille A) ou `TP XX` + `Corrigé` + indice optionnel (Famille B) ;
  - `quiz` : `better-quiz-box` | `callout-qcm` | `flash-qa` | `synthesized-qcm` (M2) ;
  - `challenge` : défi exécutable (SQL `Boutique`/`AdventureWorks`, JS/DOM, React, polyglotte) ;
  - `evaluation` : examen de palier noté `/20` ou `/100` (`Evaluations/Lot XX`) ;
  - `milestone` / `project` : jalon obligatoire (`Projet fil rouge`, `CarnetDev`) ou projet de consolidation/portfolio.

### 2.3.2 Trois adaptateurs d'ingestion par famille (+ règles d'assainissement)

1. **`DataviewJSLbdAdapter` (Famille A : `C#`, `SQL Server`, `SSIS`) :**
   - Exploite le frontmatter YAML (`parcours`, `type`, `partie`, `ordre`, `obligatoire`, `prerequis`, `debloque_apres`, `suivi_parcours`), extrait les ateliers inline `> [!question]-`, les sections `Vérifier ses acquis` et les marqueurs `#suivi-*`.
   - **Exclusion `*.zip` :** Ignorer systématiquement les archives (ex. `C#/C#.zip`).
   - **Règle de déduplication obligatoire pour `SSIS/` :** Retenir l'arborescence **v3 canonique** (`Tableau de bord.md`, `#suivi-ssis-v3`, `Accueil.md`, `Programme.md`, dossiers `01..05` par chapitre `01..30`, `06 - Projets et défis/`, `07 - Ressources/`), **exclure/remplacer les fichiers plats `Chapitre 01..03 - *.md`** au profit exclusif de `01..03/Chapitre 01..03 - *.md` (qui contiennent déjà les 6 callouts `> [!question]-` par chapitre et les liens v3 `[[Accueil]]`, `[[Programme]]`, `[[Tableau de bord]]`, évitant ainsi la double ingestion des 18 ateliers), et exclure les artefacts hérités du Lot-1 (`01 - Tableau de bord.md`, `00 - Accueil.md`, `06 - Projets de consolidation/`, `07 - Projet fil rouge/`, doublons `09 - Ressources et laboratoires/`).
2. **`Vault30Ch10LotsAdapter` (Famille B : `Blazor`, `Developpeur agnostique`, `JavaScript`, `React`, `Rust & Dioxus`) :**
   - Agrège `5 parties × 6 chapitres` en `10 lots` (`Lot 01 = Ch 01–03` à `Lot 10 = Ch 28–30`), apparie chaque `TP` avec son `Corrigé`, et rattache conditionnellement `Evaluations/Lot XX` (`Developpeur agnostique`, `Rust & Dioxus`), `QCM Chapitre XX` (`Rust & Dioxus`), `03 - Bilan et validation.md` (`JavaScript`, `React`) et `Projets/01..05`.
   - Pour `Blazor`, lit le frontmatter (`chapitre`, `atelier`, `lot`, `partie`, `type`) et relie `#suivi-blazor-v1` / `CarnetDev V1..V4` malgré l'absence de `dataviewjs`.
3. **`GithubMarkdownAdapter` (Famille C : `formation-ms-sql-server-tsql`) :**
   - Parcourt `01-*`..`08-*` (`README.md`, `NN-*.md`, `NN.M-*.md`) et `09-annexes/` (`A`–`H`), réattache les **70 exercices centralisés** de `09-annexes/C-exercices/01..08.md` à leur module parent via l'identifiant `1.x`..`8.x`, et déclare `09-annexes/B-base-exemple/boutique-creation.sql` comme jeu de données initial.
4. **Indexation des notes hors-cours (`Docker_Note.md`) :** Classée dans un tiroir global `SupplementaryNotes`, jamais comme module de formation.

### 2.3.3 Pipeline de parsing dual Markdown / Obsidian / Quiz

- **Extracteur YAML tolérant :** Obligatoire quand présent (`C#`, `SQL Server`, `SSIS`, `Blazor`), repli déterministe sur les noms de dossiers/fichiers et `SOMMAIRE.md` lorsqu'absent (`0/30` dans `JavaScript`, `React`, `Developpeur agnostique`, `Rust & Dioxus`, `formation-ms-sql-server-tsql`).
- **Résolveur de liens unifié :** Traite les liens relatifs (`../fichier.md`), racine-relatifs GitHub (`/SOMMAIRE.md` → `<courseRoot>/SOMMAIRE.md`), et wikilinks Obsidian (`[[Cible]]`, `[[Chemin/Cible|Alias]]`, `[[Cible#Ancre]]`), avec indexation floue par nom de fichier dans le cours et rendu propre en badge « lien externe / non résolu » pour les références orphelines (`[[DDEV]]` dans `Docker_Note.md`).
- **Normaliseur de blocs pédagogiques repliables :** Unifie les callouts Obsidian (`> [!question]-`, `> [!tip]-`, `> [!success]-`, `> [!answer]-`, `> [!info]`, `> [!warning]`, `> [!note]`, `> [!danger]`), les balises HTML `<details><summary>` (`SSIS` Ch 04–30) et les marqueurs emoji Famille C (`📝`, `💡`, `✅`, `🧠`) vers un composant unique `<RevealBlock kind="prompt|hint|solution|explanation|info|warning">`.
- **Parseur QCM multi-format (4 formats) :**
  1. Blocs ```` ```quiz ```` Better Quiz Box (`Rust & Dioxus` Ch 01–24) ;
  2. Listes `- [ ] A./B./C.` + `> [!answer]-` (`Rust & Dioxus` Ch 25–30) ;
  3. Blocs `Questions flash` + `> [!success]- Réponses` (`JavaScript` Ch 01–06 uniquement) ;
  4. Banque JSON synthétisée (`formation-ms-sql-server-tsql` + cours sans QCM natif).

### 2.3.4 Matrice `ExecutionProvider` pluggable (couvrant les 9 cours)

| ID `ExecutionProvider` | Mode d'exécution recommandé | Cours cibles | Mode dégradé / Fallback |
|---|---|---|---|
| `sql-tsql` | **Hybride :** moteur navigateur `sql.js` (SQLite WASM pour `SELECT` Classe B sur `Boutique` **avec pré-processeur/transpileur T-SQL → SQLite borné** indispensable pour les 5 solutions strictement incompatibles telles quelles : `3.3`/`5.3` `N'...'` → `'...'`, `3.6` `TOP (3)` → `LIMIT 3`, `4.3`/`4.4` concaténation `+` → `\|\|` évitant le `0` silencieux SQLite ; `4.8` `WITH ... UNION ALL` s'exécute nativement en SQLite, `WITH RECURSIVE` ne servant qu'à la portabilité ANSI/PostgreSQL ; `4.9`–`4.10` requièrent SQLite ≥ 3.25 et `7.3` échoue sur l'énoncé `YEAR()` mais réussit sur la solution SARGable ; sinon routage SQL Server 2022) + conteneur SQL Server 2022+ (`mcr.microsoft.com/mssql/server:2022-latest`) ou passerelle API pour DDL/DML (Classe C), T-SQL avancé (Classe D) et `AdventureWorks2025` | `formation-ms-sql-server-tsql`, `SQL Server`, scripts `.sql` de `SSIS` | Validation syntaxique AST T-SQL + comparaison déclarative du jeu de résultats attendu |
| `js-browser-sandbox` | Sandbox navigateur (Web Worker / `iframe` isolée + prévisualisation DOM/JSX transpilée) | `JavaScript` (Ch 01–24), `React`, scripts `.js`/`.mjs` de `Developpeur agnostique` | Runner Node / Vitest local pour Ch 25–30 Node (`JavaScript`) |
| `dotnet-blazor-csharp` | Runner / compilateur serveur `.NET 10` (conteneurisé) + prévisualisation Razor | `C#`, `Blazor` | Checklist de critères de réussite + vérification E/S guidée |
| `rust-sandbox` | Runner serveur `cargo test` / `rustc` ou passerelle Rust Playground | `Rust & Dioxus` | QCM natifs (30 chapitres) + auto-évaluation guidée sur pistes de correction |
| `polyglot-cli` | Exécuteur multi-runtime conteneurisé (`.py`, `.mjs`, `.cs`, `.go`, `.sql`) | `Developpeur agnostique` | Évaluations `/20` + grille de correction + pseudo-code |
| `conceptual-quiz` | Sans exécuteur de code : QCM, schémas, grilles SARGability / ACID / architecture | Modules conceptuels (`T-SQL` M1, `SSIS` Ch 01–03, `Blazor` Ch 01, `DA` Ch 01–03) | — |

### 2.3.5 Mappage unifié de gamification et de suivi (`M1 → M2`)

| Artefact source sur disque | Famille(s) | Rôle gamifié canonique | Règle XP / Progression |
|---|---|---|---|
| Chapitre / Sous-section lue | A, B, C | Nœud de compétence / Leçon | XP de complétion de lecture + déblocage des défis associés |
| Marqueur `#suivi-*` (1 / chapitre) | A (`C#`, `SQL Server`, `SSIS-lbd`) | Validation de nœud obligatoire | Attribution de l'XP chapitre après validation des ateliers requis |
| Cases `- [ ]` TP / Atelier (6 / chapitre) | A (`SSIS-v3`), B (tous) | Quêtes pratiques unitaires | XP unitaire par TP + bonus d'achèvement `6/6` |
| `09-annexes/C-exercices` (70 exos) | C (`formation-ms-sql-server-tsql`) | Défis SQL / conceptuels gradués | XP pondérée selon la difficulté réelle (`⭐` < `⭐⭐` < `⭐⭐⭐`) |
| `QCM` / `Questions flash` / Quiz M2 | B (`Rust`, `JS`), C (+ générés) | Contrôle de palier / Boss | Seuil de maîtrise (ex. ≥ 70–80 %) requis pour badge de module |
| `Evaluations/Lot XX` (`/20` et `/100`) | B (`Developpeur agnostique`, `Rust`) | Examen de palier (tous les 3 ch.) | Parseur multi-barème (`/20` pour `Developpeur agnostique` et `Rust` Lots `01–02`, `/100` pour `Rust` Lots `03–10`, avec tolérance sur l'absence de `[!success]` en Lots `03` et `05–10`) normalisé en pourcentage : paliers `≥ 80 %` / `16–20/20` (Or), `60–79 %` / `12–15/20` (Argent), `< 60 %` / `<12/20` (Révision) |
| `Projets fil rouge` (jalons) & `Projet final` | A (`C#`, `SQL Server`, `SSIS`), B (`Blazor` CarnetDev) | Quête principale obligatoire | Déblocage séquentiel piloté par `prerequis` / `debloque_apres` |
| `Projets de consolidation` / `Projets 01..05` | A (`C#`, `SQL Server`), B (tous) | Quêtes annexes / Portfolio | Badges bonus optionnels hors pourcentage de complétion principal |
