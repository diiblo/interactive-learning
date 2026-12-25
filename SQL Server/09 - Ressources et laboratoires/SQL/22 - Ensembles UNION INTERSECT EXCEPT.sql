-- Chapitre 12 : UNION / UNION ALL / INTERSECT / EXCEPT
-- AdventureWorks2025 OLTP, lecture seule.
USE [AdventureWorks2025];

-- Reunir les produits rouges ou bleus sans doublon.
SELECT ProductID, Name AS Produit
FROM Production.Product WHERE Color = N'Red'
UNION
SELECT ProductID, Name AS Produit
FROM Production.Product WHERE Color = N'Blue'
ORDER BY ProductID;

-- Experimenter des doublons certains (memes deux SELECT).
SELECT ProductID FROM Production.Product WHERE ListPrice > 0
UNION ALL
SELECT ProductID FROM Production.Product WHERE ListPrice > 0
ORDER BY ProductID;

-- Intersection de deux populations.
SELECT ProductID FROM Production.Product WHERE Color IS NOT NULL
INTERSECT
SELECT ProductID FROM Production.Product WHERE ListPrice > 0
ORDER BY ProductID;

-- Produits sans ligne de commande.
SELECT ProductID FROM Production.Product
EXCEPT
SELECT ProductID FROM Sales.SalesOrderDetail
ORDER BY ProductID;

-- Controle d'equivalence dans les deux sens.
SELECT ProductID FROM Production.Product WHERE Color IN (N'Red', N'Black')
EXCEPT
SELECT ProductID FROM Production.Product WHERE Color = N'Red' OR Color = N'Black';

SELECT ProductID FROM Production.Product WHERE Color = N'Red' OR Color = N'Black'
EXCEPT
SELECT ProductID FROM Production.Product WHERE Color IN (N'Red', N'Black');
