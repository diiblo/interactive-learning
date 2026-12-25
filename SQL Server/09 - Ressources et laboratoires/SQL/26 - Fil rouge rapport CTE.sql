-- 26 - Fil rouge rapport CTE.sql
-- Laboratoire AdventureWorks2025, lecture seule.

USE [AdventureWorks2025];

-- 1. Statistiques par commande.
;WITH StatsCommande AS (
    SELECT SalesOrderID,
           COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
           SUM(OrderQty) AS QuantiteUnites
    FROM Sales.SalesOrderDetail
    GROUP BY SalesOrderID
)
SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites
FROM StatsCommande
ORDER BY SalesOrderID;

-- 2. Date de la commande.
;WITH StatsCommande AS (
    SELECT SalesOrderID,
           COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
           SUM(OrderQty) AS QuantiteUnites
    FROM Sales.SalesOrderDetail
    GROUP BY SalesOrderID
)
SELECT TOP (20) h.SalesOrderID, h.OrderDate,
       s.ReferencesDistinctes, s.QuantiteUnites
FROM Sales.SalesOrderHeader AS h
INNER JOIN StatsCommande AS s ON s.SalesOrderID = h.SalesOrderID
ORDER BY h.SalesOrderID;

-- 3. Agregation puis etiquetage.
;WITH StatsCommande AS (
    SELECT SalesOrderID,
           COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
           SUM(OrderQty) AS QuantiteUnites
    FROM Sales.SalesOrderDetail
    GROUP BY SalesOrderID
),
CommandesClassees AS (
    SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites,
           CASE WHEN QuantiteUnites >= 10 THEN N'Volume élevé'
                ELSE N'Volume courant' END AS ClasseVolume
    FROM StatsCommande
)
SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites, ClasseVolume
FROM CommandesClassees
ORDER BY SalesOrderID;

-- 4. Regroupement des commandes par classe.
;WITH StatsCommande AS (
    SELECT SalesOrderID, SUM(OrderQty) AS QuantiteUnites
    FROM Sales.SalesOrderDetail
    GROUP BY SalesOrderID
),
CommandesClassees AS (
    SELECT SalesOrderID,
           CASE WHEN QuantiteUnites >= 10 THEN N'Volume élevé'
                ELSE N'Volume courant' END AS ClasseVolume
    FROM StatsCommande
)
SELECT ClasseVolume, COUNT(*) AS NombreCommandes
FROM CommandesClassees
GROUP BY ClasseVolume
ORDER BY ClasseVolume;

-- Comparaison : toutes les commandes qui ont au moins un détail.
SELECT COUNT(DISTINCT SalesOrderID) AS CommandesAvecDetails
FROM Sales.SalesOrderDetail;
