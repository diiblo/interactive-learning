---
title: "Projet 05 — Construire un palmarès client et produit"
type: projet
parcours: sql-server-lbd
partie: 2
ordre: 5
prerequis: 15
obligatoire: false
tags: [sql-server, adventureworks2025, projet-facultatif, fenetres]
---

# Projet de consolidation 05 — Construire un palmarès client et produit

**Facultatif, après le chapitre 15.** Ce projet te demande de construire un petit dossier d'analyse compréhensible par un responsable commercial. Il mobilise plusieurs chapitres, en particulier les agrégations, les CTE et les fonctions de fenêtre. Il ne compte pas dans la progression obligatoire.

## Commande du responsable commercial

> Nous avons besoin d'un classement fiable des clients, des trois produits les plus chers de chaque sous-catégorie et d'une comparaison des commandes successives. Les résultats doivent être reproductibles : aucun rang arbitraire et aucune confusion entre commandes, lignes de commande et clients.

**Livrables :** `Projet05_Analyses.sql`, comportant les quatre requêtes numérotées et commentées, et `Projet05_Synthese.md` (quatre conclusions de trois à cinq phrases, appuyées sur les chiffres observés dans SSMS). N'écris aucune instruction qui modifie AdventureWorks2025.

1. **Top des clients par montant commandé :** calculer leur nombre de commandes et leur somme de `TotalDue`, puis classer les clients du plus grand total au plus petit avec `DENSE_RANK`. Montrer les dix premières lignes et régler l'ordre des égalités.
2. **Palmarès des produits par sous-catégorie :** pour chaque sous-catégorie non nulle, identifier les **trois produits aux prix catalogue les plus élevés**. À prix égal, le plus petit `ProductID` vient en premier. Ne pas perdre les sous-catégories contenant moins de trois produits.
3. **Fréquence des commandes :** reprendre les commandes d'un même client chronologiquement ; afficher pour chaque commande sa précédente date et le nombre de jours calendaires écoulés. Limiter l'affichage aux trente premières lignes, après calcul de l'historique complet.
4. **Lissage des montants :** afficher les quinze premières commandes par date puis identifiant, accompagnées de la moyenne de `TotalDue` sur la commande courante et les deux précédentes.

## Critères d'acceptation

- Mission 1 : une ligne par client ; le rang dense dépend uniquement du **total des montants**, pas de son identifiant. Un client qui a plusieurs commandes ne doit pas être répété.
- Mission 2 : au plus trois lignes par sous-catégorie ; `Position` vaut 1, 2 ou 3 ; aucun `ProductSubcategoryID` nul n'apparaît ; `ProductID` départage les prix égaux.
- Mission 3 : la date précédente ne provient **jamais d'un autre client** ; le premier achat de chaque client a un délai `NULL`.
- Mission 4 : les deux premières moyennes portent sur 1 puis 2 commandes, les autres sur 3 commandes ; aucune confusion avec des jours ou des mois.
- Les calculs sur les montants de commande sont faits à partir de `Sales.SalesOrderHeader`, sans multiplication artificielle due à une jointure aux détails.

> [!tip]- Indices
> 1. `StatsClients` agrège `SalesOrderHeader` par `CustomerID`, puis `DENSE_RANK()` classe les totaux.
> 2. Dans `ProduitsClasses`, `ROW_NUMBER()` utilise `PARTITION BY ProductSubcategoryID`, puis un filtre externe retient les positions 1 à 3.
> 3. Une CTE `Historique` calcule `LAG(OrderDate)` par client ; la requête finale utilise `DATEDIFF`.
> 4. Le cadre `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` s'applique à un `AVG` ordonné par date **et** identifiant.

> [!success]- Proposition de solution expliquée
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Palmarès à la granularité CLIENT.
> ;WITH StatsClients AS (
>     SELECT CustomerID, COUNT(*) AS NombreCommandes,
>            SUM(TotalDue) AS MontantCommandes
>     FROM Sales.SalesOrderHeader
>     GROUP BY CustomerID
> )
> SELECT TOP (10) CustomerID, NombreCommandes, MontantCommandes,
>        DENSE_RANK() OVER (ORDER BY MontantCommandes DESC) AS Rang
> FROM StatsClients
> ORDER BY MontantCommandes DESC, CustomerID;
>
> -- 2. Trois produits les plus chers par sous-catégorie connue.
> ;WITH ProduitsClasses AS (
>     SELECT ProductSubcategoryID, ProductID, Name, ListPrice,
>            ROW_NUMBER() OVER (
>                PARTITION BY ProductSubcategoryID
>                ORDER BY ListPrice DESC, ProductID
>            ) AS Position
>     FROM Production.Product
>     WHERE ProductSubcategoryID IS NOT NULL
> )
> SELECT ProductSubcategoryID, ProductID, Name, ListPrice, Position
> FROM ProduitsClasses
> WHERE Position <= 3
> ORDER BY ProductSubcategoryID, Position;
>
> -- 3. Intervalle calendaire depuis la commande précédente du CLIENT.
> ;WITH Historique AS (
>     SELECT CustomerID, SalesOrderID, OrderDate,
>            LAG(OrderDate) OVER (
>                PARTITION BY CustomerID
>                ORDER BY OrderDate, SalesOrderID
>            ) AS DatePrecedente
>     FROM Sales.SalesOrderHeader
> )
> SELECT TOP (30) CustomerID, SalesOrderID, OrderDate, DatePrecedente,
>        DATEDIFF(day, DatePrecedente, OrderDate) AS JoursCalendaires
> FROM Historique
> ORDER BY CustomerID, OrderDate, SalesOrderID;
>
> -- 4. Moyenne des montants des trois dernières commandes.
> SELECT TOP (15) SalesOrderID, OrderDate, TotalDue,
>        AVG(TotalDue) OVER (
>            ORDER BY OrderDate, SalesOrderID
>            ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
>        ) AS MoyenneTroisCommandes
> FROM Sales.SalesOrderHeader
> ORDER BY OrderDate, SalesOrderID;
> ```
>
> **1.** La CTE stabilise la granularité client ; `DENSE_RANK` conserve les égalités de total. **2.** `ROW_NUMBER` attribue une position unique dans chaque sous-catégorie ; `ProductID` départage les prix identiques. **3.** `LAG` respecte la frontière de chaque client et la CTE permet d'afficher un délai sans refaire le calcul. **4.** `AVG ... ROWS` lisse les montants sur **trois commandes consécutives**, non trois jours.

## Ce qu'il faut expliquer dans la synthèse

Donne les chiffres réellement observés sur ton serveur. Pour chaque tableau, précise l'unité d'analyse : client, produit, commande ou montant. Explique pourquoi la position 3 d'un groupe ne signifie pas nécessairement le troisième **prix distinct**, et pourquoi une moyenne de trois commandes ne décrit pas une moyenne sur trois jours.

- [ ] **Projet 05 validé** : quatre requêtes, jeux de tests et synthèse réalisés. #suivi-sql-server-lbd

[[Chapitre 15 - Analyser avec les fonctions de fenêtre|← Chapitre 15]] · [[Étape 08 - Classer les clients et suivre les commandes|Fil rouge]] · [[01 - Tableau de bord|Progression]]
