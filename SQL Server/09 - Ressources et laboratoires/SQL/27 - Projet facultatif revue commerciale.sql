-- 27 - Projet facultatif revue commerciale.sql
-- Laboratoire AdventureWorks2025, lecture seule.

USE [AdventureWorks2025];

-- 1. Critères communs, comparaison de clés.
SELECT ProductID FROM Production.Product WHERE Color IS NOT NULL
INTERSECT
SELECT ProductID FROM Production.Product WHERE ListPrice > 0
ORDER BY ProductID;

-- 2. En ligne, sans appartenir à la classe des grosses commandes.
SELECT SalesOrderID FROM Sales.SalesOrderHeader WHERE OnlineOrderFlag = 1
EXCEPT
SELECT SalesOrderID FROM Sales.SalesOrderHeader WHERE TotalDue > 1000
ORDER BY SalesOrderID;

-- 3. Étiqueter puis agréger.
;WITH Segments AS (
    SELECT CASE
               WHEN ListPrice = 0 THEN N'Sans prix'
               WHEN ListPrice > 0 THEN N'Tarif positif'
               ELSE N'Autre ou absent'
           END AS Segment
    FROM Production.Product
)
SELECT Segment, COUNT(*) AS NombreProduits
FROM Segments
GROUP BY Segment
ORDER BY Segment;

-- 4. Grouper avant de filtrer les quantités/références.
;WITH Quantites AS (
    SELECT SalesOrderID,
           COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
           SUM(OrderQty) AS QuantiteUnites
    FROM Sales.SalesOrderDetail
    GROUP BY SalesOrderID
)
SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites
FROM Quantites
WHERE ReferencesDistinctes >= 3
ORDER BY ReferencesDistinctes DESC, SalesOrderID;
