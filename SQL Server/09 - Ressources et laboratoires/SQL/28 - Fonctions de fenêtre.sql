-- SQL Server - Learning by Doing | Chapitre 15
-- AdventureWorks2025 OLTP | Lecture seule
-- Corriges des ateliers 15.1 a 15.9. Executer dans SSMS.
-- Pour apprendre, resoudre chaque atelier AVANT de consulter ce fichier.

-- ==============================================
-- ATELIER 15.1
-- ==============================================
USE [AdventureWorks2025];
SELECT ProductID, Name, ProductSubcategoryID,
       COUNT(*) OVER (PARTITION BY ProductSubcategoryID) AS TailleGroupe
FROM Production.Product
ORDER BY ProductSubcategoryID, ProductID;

-- ==============================================
-- ATELIER 15.2
-- ==============================================
USE [AdventureWorks2025];
SELECT TOP (10) ProductID, Name, ListPrice,
       ROW_NUMBER() OVER (
           ORDER BY ListPrice DESC, ProductID
       ) AS PositionPrix
FROM Production.Product
ORDER BY ListPrice DESC, ProductID;

-- ==============================================
-- ATELIER 15.3
-- ==============================================
USE [AdventureWorks2025];
;WITH Classes AS (
    SELECT ProductID, Name, ProductSubcategoryID, ListPrice,
           ROW_NUMBER() OVER (
               PARTITION BY ProductSubcategoryID
               ORDER BY ListPrice DESC, ProductID
           ) AS Position
    FROM Production.Product
    WHERE ProductSubcategoryID IS NOT NULL
)
SELECT ProductSubcategoryID, Name, ListPrice, Position
FROM Classes
WHERE Position <= 2
ORDER BY ProductSubcategoryID, Position;

-- ==============================================
-- ATELIER 15.4
-- ==============================================
USE [AdventureWorks2025];
SELECT Nom, Points,
       RANK() OVER (ORDER BY Points DESC) AS Rang,
       DENSE_RANK() OVER (ORDER BY Points DESC) AS RangDense
FROM (VALUES (N'Ada', 90), (N'Lin', 90), (N'Noé', 70)) AS Scores(Nom, Points)
ORDER BY Points DESC, Nom;

-- ==============================================
-- ATELIER 15.5
-- ==============================================
USE [AdventureWorks2025];
SELECT TOP (15)
       SalesOrderID, SalesOrderDetailID, ProductID, OrderQty,
       SUM(OrderQty) OVER (PARTITION BY SalesOrderID) AS UnitesDansCommande
FROM Sales.SalesOrderDetail
ORDER BY SalesOrderID, SalesOrderDetailID;

-- ==============================================
-- ATELIER 15.6
-- ==============================================
USE [AdventureWorks2025];
SELECT TOP (10) SalesOrderID, OrderDate, TotalDue,
       SUM(TotalDue) OVER (
           ORDER BY OrderDate, SalesOrderID
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS MontantCumule
FROM Sales.SalesOrderHeader
ORDER BY OrderDate, SalesOrderID;

-- ==============================================
-- ATELIER 15.7
-- ==============================================
USE [AdventureWorks2025];
SELECT TOP (10) SalesOrderID, OrderDate, TotalDue,
       AVG(TotalDue) OVER (
           ORDER BY OrderDate, SalesOrderID
           ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
       ) AS MoyenneTroisCommandes
FROM Sales.SalesOrderHeader
ORDER BY OrderDate, SalesOrderID;

-- ==============================================
-- ATELIER 15.8
-- ==============================================
USE [AdventureWorks2025];
SELECT TOP (20) CustomerID, SalesOrderID, OrderDate,
       LAG(OrderDate) OVER (
           PARTITION BY CustomerID
           ORDER BY OrderDate, SalesOrderID
       ) AS DatePrecedente
FROM Sales.SalesOrderHeader
ORDER BY CustomerID, OrderDate, SalesOrderID;

-- ==============================================
-- ATELIER 15.9
-- ==============================================
USE [AdventureWorks2025];
;WITH StatsClients AS (
    SELECT CustomerID,
           COUNT(*) AS NombreCommandes,
           SUM(TotalDue) AS MontantCumuleClient
    FROM Sales.SalesOrderHeader
    GROUP BY CustomerID
)
SELECT TOP (10) CustomerID, NombreCommandes,
       MontantCumuleClient,
       DENSE_RANK() OVER (
           ORDER BY MontantCumuleClient DESC
       ) AS RangMontant
FROM StatsClients
ORDER BY MontantCumuleClient DESC, CustomerID;

