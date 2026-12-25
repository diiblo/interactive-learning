-- SQL Server - Learning by Doing | Projet 05 - Consolidation
-- AdventureWorks2025 OLTP | Lecture seule
-- Corrige de reference : comparer uniquement apres tentative personnelle.

USE [AdventureWorks2025];

-- 1. Palmarès à la granularité CLIENT.
;WITH StatsClients AS (
    SELECT CustomerID, COUNT(*) AS NombreCommandes,
           SUM(TotalDue) AS MontantCommandes
    FROM Sales.SalesOrderHeader
    GROUP BY CustomerID
)
SELECT TOP (10) CustomerID, NombreCommandes, MontantCommandes,
       DENSE_RANK() OVER (ORDER BY MontantCommandes DESC) AS Rang
FROM StatsClients
ORDER BY MontantCommandes DESC, CustomerID;

-- 2. Trois produits les plus chers par sous-catégorie connue.
;WITH ProduitsClasses AS (
    SELECT ProductSubcategoryID, ProductID, Name, ListPrice,
           ROW_NUMBER() OVER (
               PARTITION BY ProductSubcategoryID
               ORDER BY ListPrice DESC, ProductID
           ) AS Position
    FROM Production.Product
    WHERE ProductSubcategoryID IS NOT NULL
)
SELECT ProductSubcategoryID, ProductID, Name, ListPrice, Position
FROM ProduitsClasses
WHERE Position <= 3
ORDER BY ProductSubcategoryID, Position;

-- 3. Intervalle calendaire depuis la commande précédente du CLIENT.
;WITH Historique AS (
    SELECT CustomerID, SalesOrderID, OrderDate,
           LAG(OrderDate) OVER (
               PARTITION BY CustomerID
               ORDER BY OrderDate, SalesOrderID
           ) AS DatePrecedente
    FROM Sales.SalesOrderHeader
)
SELECT TOP (30) CustomerID, SalesOrderID, OrderDate, DatePrecedente,
       DATEDIFF(day, DatePrecedente, OrderDate) AS JoursCalendaires
FROM Historique
ORDER BY CustomerID, OrderDate, SalesOrderID;

-- 4. Moyenne des montants des trois dernières commandes.
SELECT TOP (15) SalesOrderID, OrderDate, TotalDue,
       AVG(TotalDue) OVER (
           ORDER BY OrderDate, SalesOrderID
           ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
       ) AS MoyenneTroisCommandes
FROM Sales.SalesOrderHeader
ORDER BY OrderDate, SalesOrderID;
