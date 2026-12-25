-- Chapitre 14 : CTE ordinaires et recursives
-- AdventureWorks2025 OLTP, lecture seule.
USE [AdventureWorks2025];

-- Selection nommee, portee d'une seule instruction.
;WITH Tarifes AS (
    SELECT ProductID, Name, ListPrice
    FROM Production.Product
    WHERE ListPrice > 0
)
SELECT TOP (10) ProductID, Name, ListPrice
FROM Tarifes
ORDER BY ListPrice DESC, ProductID;

-- Simplifier un GROUP BY avec un CASE dans une CTE.
;WITH Segments AS (
    SELECT ProductID,
           CASE WHEN ListPrice = 0 THEN N'Sans prix'
                ELSE N'Autres valeurs' END AS Gamme
    FROM Production.Product
)
SELECT Gamme, COUNT(*) AS Nombre
FROM Segments
GROUP BY Gamme
ORDER BY Gamme;

-- Deux CTE, resultat agrege puis filtre.
;WITH Effectifs AS (
    SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
           COUNT(p.ProductID) AS Nombre
    FROM Production.ProductSubcategory AS s
    LEFT JOIN Production.Product AS p
        ON p.ProductSubcategoryID = s.ProductSubcategoryID
    GROUP BY s.ProductSubcategoryID, s.Name
),
SousCategoriesActives AS (
    SELECT ProductSubcategoryID, SousCategorie, Nombre
    FROM Effectifs
    WHERE Nombre >= 10
)
SELECT ProductSubcategoryID, SousCategorie, Nombre
FROM SousCategoriesActives
ORDER BY Nombre DESC, ProductSubcategoryID;

-- Difference entre references et unites commandees.
;WITH StatsCommandes AS (
    SELECT SalesOrderID,
           COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
           SUM(OrderQty) AS QuantiteArticles
    FROM Sales.SalesOrderDetail
    GROUP BY SalesOrderID
)
SELECT TOP (20) h.SalesOrderID, h.OrderDate,
       q.ReferencesDistinctes, q.QuantiteArticles
FROM Sales.SalesOrderHeader AS h
INNER JOIN StatsCommandes AS q ON q.SalesOrderID = h.SalesOrderID
ORDER BY h.SalesOrderID;

-- Recursion bornée ; resultat exact 0,1,2,3,4.
;WITH Suite(Niveau) AS (
    SELECT 0
    UNION ALL
    SELECT Niveau + 1 FROM Suite WHERE Niveau < 4
)
SELECT Niveau FROM Suite
ORDER BY Niveau
OPTION (MAXRECURSION 10);
