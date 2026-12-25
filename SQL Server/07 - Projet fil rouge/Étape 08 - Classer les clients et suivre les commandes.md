---
title: "Étape 08 — Classer les clients et suivre les commandes"
type: jalon
parcours: sql-server-lbd
partie: 2
ordre: 8
prerequis: 15
obligatoire: true
tags: [sql-server, adventureworks2025, fil-rouge, fenetres]
---

# Étape 08 — Classer les clients et suivre les commandes

> [!info] Navigation
> [[Chapitre 15 - Analyser avec les fonctions de fenêtre|Prérequis : chapitre 15]] · [[Étape 07 - Construire un rapport commercial en plusieurs étapes|Jalon précédent]] · [[01 - Tableau de bord|Progression]]

**Contexte :** après le rapport agrégé du jalon 07, l'équipe commerciale veut un **palmarès reproductible des clients**, puis une chronologie de leurs achats. Cette fois, chaque rapport doit montrer à quel niveau il travaille : **client** ou **commande**.

**Quand commencer :** après avoir validé le chapitre 15 et ses ateliers. Tu dois savoir utiliser `GROUP BY`, CTE, `ROW_NUMBER`, `DENSE_RANK`, `LAG` et `SUM() OVER`.

**Livrables :** `Jalon08_Classements.sql`, comportant les quatre missions ci-dessous dans l'ordre, et un court compte rendu `Jalon08_Observations.md` avec une observation métier, un test réalisé et une limite de chaque rapport. Base `AdventureWorks2025` OLTP, lecture seule.

## Missions

1. **Palmarès des clients.** Produire une ligne par `CustomerID`, contenant nombre de commandes et montant total `TotalDue` de ses commandes. Classer avec `DENSE_RANK` sur le montant décroissant, puis afficher les vingt premiers clients dans un ordre déterministe. Un montant égal doit produire le même rang.
2. **Premières commandes de chaque client.** Numéroter les commandes **dans chaque client** en suivant `OrderDate`, puis `SalesOrderID`, et conserver au plus **deux commandes par client**. Afficher `CustomerID`, `SalesOrderID`, `OrderDate` et `Position`.
3. **Délai entre deux commandes.** Afficher les vingt premières commandes, triées par client et date, avec la date précédente de **ce même client** puis le nombre de frontières de jour franchies. Pour sa première commande, les deux informations précédentes doivent être `NULL`.
4. **Montant progressif par client.** Afficher les vingt premières commandes dans le même ordre avec `TotalDue` et la somme des montants depuis la première commande du client jusqu'à la ligne courante. Le cumul doit recommencer pour un nouveau client.

## Tests de réception et questions d'interprétation

- Mission 1 : il y a **une seule ligne par client**, car la CTE agrège `SalesOrderHeader` **avant** le classement. Deux montants identiques obtiennent le même rang dense. Le `TOP (20)` est appliqué après le calcul du rang global.
- Mission 2 : les positions d'un même client sont **1 puis 2** (ou seulement 1 s'il n'a qu'une commande). Ne pas utiliser `TOP (2)` sans partition.
- Mission 3 : `LAG` ne retourne jamais une date provenant d'un autre client. `DATEDIFF(day, ...)` mesure un franchissement de dates, pas une durée exacte en jours de 24 heures.
- Mission 4 : pour la première commande de chaque client, le cumul est son montant `TotalDue` ; toutes les additions utilisent **les entêtes** et non une jointure aux lignes de détail, afin d'éviter de compter plusieurs fois un même total.
- **Vocabulaire :** `TotalDue` est un montant total de commande. Le rapport décrit des commandes de l'échantillon historique AdventureWorks, pas des encaissements effectivement confirmés ni une marge commerciale.

> [!tip]- Indices progressifs
> **1.** Regroupe par `CustomerID` dans une CTE `StatsClients`, puis applique `DENSE_RANK() OVER (ORDER BY MontantCommandes DESC)`.
>
> **2.** Place `ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY OrderDate, SalesOrderID)` dans une CTE et filtre `Position <= 2` à l'extérieur.
>
> **3.** Place `LAG(OrderDate)` dans une CTE `Historique`, puis calcule `DATEDIFF(day, DatePrecedente, OrderDate)` dans le `SELECT` final.
>
> **4.** `SUM(TotalDue) OVER (PARTITION BY CustomerID ORDER BY OrderDate, SalesOrderID ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`.

> [!success]- Corrigé complet et explications
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Classer des CLIENTS, pas des commandes.
> ;WITH StatsClients AS (
>     SELECT CustomerID,
>            COUNT(*) AS NombreCommandes,
>            SUM(TotalDue) AS MontantCommandes
>     FROM Sales.SalesOrderHeader
>     GROUP BY CustomerID
> )
> SELECT TOP (20) CustomerID, NombreCommandes, MontantCommandes,
>        DENSE_RANK() OVER (ORDER BY MontantCommandes DESC) AS RangMontant
> FROM StatsClients
> ORDER BY MontantCommandes DESC, CustomerID;
>
> -- 2. Trouver les DEUX premières commandes de chaque client.
> ;WITH CommandesClassees AS (
>     SELECT CustomerID, SalesOrderID, OrderDate,
>            ROW_NUMBER() OVER (
>                PARTITION BY CustomerID
>                ORDER BY OrderDate, SalesOrderID
>            ) AS Position
>     FROM Sales.SalesOrderHeader
> )
> SELECT CustomerID, SalesOrderID, OrderDate, Position
> FROM CommandesClassees
> WHERE Position <= 2
> ORDER BY CustomerID, Position;
>
> -- 3. Intervalle calendaire entre deux commandes du même client.
> ;WITH Historique AS (
>     SELECT CustomerID, SalesOrderID, OrderDate,
>            LAG(OrderDate) OVER (
>                PARTITION BY CustomerID
>                ORDER BY OrderDate, SalesOrderID
>            ) AS DatePrecedente
>     FROM Sales.SalesOrderHeader
> )
> SELECT TOP (20) CustomerID, SalesOrderID, OrderDate,
>        DatePrecedente,
>        DATEDIFF(day, DatePrecedente, OrderDate) AS JoursCalendaires
> FROM Historique
> ORDER BY CustomerID, OrderDate, SalesOrderID;
>
> -- 4. Cumul remis à zéro pour chaque client.
> SELECT TOP (20) CustomerID, SalesOrderID, OrderDate, TotalDue,
>        SUM(TotalDue) OVER (
>            PARTITION BY CustomerID
>            ORDER BY OrderDate, SalesOrderID
>            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
>        ) AS CumulClient
> FROM Sales.SalesOrderHeader
> ORDER BY CustomerID, OrderDate, SalesOrderID;
> ```
>
> **Mission 1 :** `GROUP BY` ramène les commandes à **une ligne par client**, puis le rang est calculé sur ces totaux. Le tri final ajoute `CustomerID` pour décider de l'ordre d'affichage en cas d'égalité, sans modifier le rang métier.
>
> **Mission 2 :** `PARTITION BY CustomerID` redémarre la numérotation ; la CTE expose `Position` à un `WHERE` externe. Ce n'est pas un classement global limité à deux commandes.
>
> **Mission 3 :** la date précédente provient du client courant seulement. La CTE rend le résultat de `LAG` réutilisable pour calculer le délai ; une première commande retourne `NULL` pour les deux colonnes dérivées.
>
> **Mission 4 :** le cadre `ROWS` produit un cumul **physique ligne par ligne**, commandé par une date puis une clé unique. Le `PARTITION BY` interdit qu'un montant d'un autre client entre dans le cumul.

## Compte rendu attendu

Écris quatre courts paragraphes : une observation **constatée dans SSMS** pour chaque mission (avec les vrais identifiants observés), le test que tu as réellement appliqué, puis la limite de ce que la requête permet de conclure. Ne prétends pas avoir trouvé le « meilleur client » selon la marge : nous ne connaissons ici que les montants des commandes.

- [ ] **Étape 08 validée** : quatre missions et leurs tests exécutés, interprétations rédigées. #suivi-sql-server-lbd

[[Chapitre 15 - Analyser avec les fonctions de fenêtre|← Chapitre 15]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]]

[[Chapitre 16 - Concevoir un modèle relationnel|→ Passer à la modélisation (chapitre 16)]]

[[Chapitre 16 - Concevoir un modèle relationnel|→ Passer à la modélisation (chapitre 16)]]

[[Chapitre 16 - Concevoir un modèle relationnel|→ Passer à la modélisation (chapitre 16)]]
