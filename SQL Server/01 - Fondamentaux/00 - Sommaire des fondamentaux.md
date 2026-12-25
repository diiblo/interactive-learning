---
title: "Sommaire — Fondamentaux SQL Server sur AdventureWorks2025"
type: sommaire
parcours: sql-server-lbd
tags: [sql-server, adventureworks2025, fondamentaux, sommaire]
---

# Sommaire — Fondamentaux SQL Server (chapitres 01 à 08)

**Base de pratique : `AdventureWorks2025` (OLTP Microsoft)**. Cette archive est cumulative : elle inclut les trois lots des fondamentaux. Commence au chapitre 01 si tu débutes, ou au chapitre 07 si tu as déjà validé les six premiers chapitres.

## Préparer son environnement

[[Installer SQL Server et AdventureWorks2025|Guide d'installation]] · [[Méthode de travail et validation|Méthode de travail]] · [[Sources et documentation SQL Server|Sources officielles]]

## Ordre des leçons

| Ordre | Chapitre | Ce que tu sauras faire | Ateliers |
|---|---|---|---:|
| 01 | [[Chapitre 01 - Découvrir SQL Server et installer AdventureWorks2025]] | Connecter SSMS, restaurer la base, lancer un `SELECT` | 4 |
| 02 | [[Chapitre 02 - Lire des données avec SELECT]] | Choisir les colonnes d'une table, les renommer | 4 |
| 03 | [[Chapitre 03 - Trier et limiter les résultats]] | Trier, dédupliquer, sélectionner et paginer | 4 |
| **Jalon 01** | [[Étape 01 - Construire une vitrine AdventureWorks]] | Constituer une vitrine de consultation sans filtre | — |
| 04 | [[Chapitre 04 - Filtrer avec WHERE]] | Écrire un filtre numérique, textuel ou de date | 5 |
| 05 | [[Chapitre 05 - Combiner des conditions logiques]] | Traduire « et », « ou », « sauf » et contrôler les priorités | 5 |
| 06 | [[Chapitre 06 - Recherches avec IN BETWEEN LIKE et NULL]] | Filtrer listes, intervalles, motifs et valeurs manquantes | 6 |
| **Jalon 02** | [[Étape 02 - Construire un moteur de recherche du catalogue]] | Livrer un fichier de recherches métier réutilisables | — |
| 07 | [[Chapitre 07 - Calculer et transformer des valeurs]] | Calculer, convertir, transformer du texte et des dates | 7 |
| 08 | [[Chapitre 08 - Regrouper et résumer les données]] | `COUNT`, `SUM`, `AVG`, `GROUP BY` et `HAVING` | 8 |
| **Jalon 03** | [[Étape 03 - Construire les indicateurs du catalogue]] | Produire cinq indicateurs commentés | — |

### Projets facultatifs

[[Projet 01 - Auditer le catalogue AdventureWorks|Projet 01 — Auditer le catalogue AdventureWorks]] : accessible **après le chapitre 06**, hors calcul obligatoire.

[[Projet 02 - Rapport qualité du catalogue|Projet 02 — Rapport qualité du catalogue]] : accessible **après le chapitre 08**, facultatif également.

## À quel moment réaliser les projets ?

Après le chapitre 03, réalise la [[Étape 01 - Construire une vitrine AdventureWorks|vitrine AdventureWorks]] **avant de commencer** les nouveaux filtres. Après le chapitre 06, réalise l'[[Étape 02 - Construire un moteur de recherche du catalogue|étape 02]]. Après le chapitre 08, réalise l'[[Étape 03 - Construire les indicateurs du catalogue|étape 03]], avant la partie sur les jointures. Cette organisation évite de demander `WHERE` ou `LIKE` à quelqu'un qui ne les a pas encore étudiés.

## Scripts de révision

Dans `09 - Ressources et laboratoires/SQL/` :

| Script | À utiliser après | Objectif |
|---|---|---|
| `01 - Diagnostic AdventureWorks2025.sql` | 01 | Contexte et premiers essais |
| `02 - Explorer Product et Person.sql` | 02 | Choix des colonnes |
| `03 - Tris distinct top pagination.sql` | 03 | Tris, `TOP`, pages |
| `04 - Fil rouge vitrine AdventureWorks.sql` | 03 | Jalon 01 |
| `05 - Filtrer avec WHERE.sql` | 04 | Comparaisons et bornes |
| `06 - AND OR NOT et parenthèses.sql` | 05 | Conditions logiques |
| `07 - IN BETWEEN LIKE IS NULL.sql` | 06 | Recherches avancées |
| `08 - Fil rouge moteur de recherche.sql` | 06 | Jalon 02 |
| `09 - Projet facultatif audit.sql` | 06 | Consolidation facultative |
| `10 - Calculs conversions et valeurs manquantes.sql` | 07 | Calculs, texte et conversions |
| `11 - Fonctions de date AdventureWorks.sql` | 07 | Dates et décalages |
| `12 - Agregations COUNT SUM AVG.sql` | 08 | Agrégats globaux |
| `13 - GROUP BY et HAVING.sql` | 08 | Résumés par groupe |
| `14 - Fil rouge indicateurs catalogue.sql` | 08 | Jalon 03 |
| `15 - Projet facultatif qualite catalogue.sql` | 08 | Consolidation facultative |

Tous les scripts pointent vers **`AdventureWorks2025`** et sont en **lecture seule**. Le nombre réel de lignes est à vérifier dans ton installation de SQL Server.

## Suivi de progression

[[01 - Tableau de bord|Tableau de bord]] : les huit chapitres et trois jalons sont obligatoires. Les deux projets facultatifs ont un suivi séparé. Les exercices individuels n'ajoutent pas de validations DataviewJS.

**Navigation :** [[00 - Accueil|Accueil]] · [[Chapitre 01 - Découvrir SQL Server et installer AdventureWorks2025|Commencer]] · [[Chapitre 07 - Calculer et transformer des valeurs|Reprendre au lot 3]]


**Partie suivante :** [[00 - Sommaire des relations et analyses|Relations et analyse de données — chapitres 09 à 11]].
