-- 25 - Fil rouge populations commerciales.sql
-- Laboratoire AdventureWorks2025, lecture seule.

USE [AdventureWorks2025];

-- 1. Appartenir à l'une ou l'autre population.
SELECT SalesOrderID FROM Sales.SalesOrderHeader
WHERE OnlineOrderFlag = 1
UNION
SELECT SalesOrderID FROM Sales.SalesOrderHeader
WHERE TotalDue > 1000
ORDER BY SalesOrderID;

-- 2. Appartenir aux deux populations.
SELECT SalesOrderID FROM Sales.SalesOrderHeader
WHERE OnlineOrderFlag = 1
INTERSECT
SELECT SalesOrderID FROM Sales.SalesOrderHeader
WHERE TotalDue > 1000
ORDER BY SalesOrderID;

-- 3. En ligne mais pas de TotalDue > 1000.
SELECT SalesOrderID FROM Sales.SalesOrderHeader
WHERE OnlineOrderFlag = 1
EXCEPT
SELECT SalesOrderID FROM Sales.SalesOrderHeader
WHERE TotalDue > 1000
ORDER BY SalesOrderID;

-- 4. Etiquetage, sans exclusion de commandes.
SELECT TOP (20) SalesOrderID, TotalDue,
       CASE WHEN TotalDue > 1000 THEN N'Importante'
            ELSE N'Ordinaire' END AS Importance
FROM Sales.SalesOrderHeader
ORDER BY SalesOrderID;
