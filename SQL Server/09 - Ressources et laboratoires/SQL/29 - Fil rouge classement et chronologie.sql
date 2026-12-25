-- SQL Server - Learning by Doing | Fil rouge - Etape 08
-- AdventureWorks2025 OLTP | Lecture seule
-- Corrige de reference : comparer uniquement apres tentative personnelle.

USE [AdventureWorks2025];

-- 1. Classer des CLIENTS, pas des commandes.
;WITH StatsClients AS (
    SELECT CustomerID,
           COUNT(*) AS NombreCommandes,
           SUM(TotalDue) AS MontantCommandes
    FROM Sales.SalesOrderHeader
    GROUP BY CustomerID
)
SELECT TOP (20) CustomerID, NombreCommandes, MontantCommandes,
       DENSE_RANK() OVER (ORDER BY MontantCommandes DESC) AS RangMontant
FROM StatsClients
ORDER BY MontantCommandes DESC, CustomerID;

-- 2. Trouver les DEUX premières commandes de chaque client.
;WITH CommandesClassees AS (
    SELECT CustomerID, SalesOrderID, OrderDate,
           ROW_NUMBER() OVER (
               PARTITION BY CustomerID
               ORDER BY OrderDate, SalesOrderID
           ) AS Position
    FROM Sales.SalesOrderHeader
)
SELECT CustomerID, SalesOrderID, OrderDate, Position
FROM CommandesClassees
WHERE Position <= 2
ORDER BY CustomerID, Position;

-- 3. Intervalle calendaire entre deux commandes du même client.
;WITH Historique AS (
    SELECT CustomerID, SalesOrderID, OrderDate,
           LAG(OrderDate) OVER (
               PARTITION BY CustomerID
               ORDER BY OrderDate, SalesOrderID
           ) AS DatePrecedente
    FROM Sales.SalesOrderHeader
)
SELECT TOP (20) CustomerID, SalesOrderID, OrderDate,
       DatePrecedente,
       DATEDIFF(day, DatePrecedente, OrderDate) AS JoursCalendaires
FROM Historique
ORDER BY CustomerID, OrderDate, SalesOrderID;

-- 4. Cumul remis à zéro pour chaque client.
SELECT TOP (20) CustomerID, SalesOrderID, OrderDate, TotalDue,
       SUM(TotalDue) OVER (
           PARTITION BY CustomerID
           ORDER BY OrderDate, SalesOrderID
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS CumulClient
FROM Sales.SalesOrderHeader
ORDER BY CustomerID, OrderDate, SalesOrderID;
