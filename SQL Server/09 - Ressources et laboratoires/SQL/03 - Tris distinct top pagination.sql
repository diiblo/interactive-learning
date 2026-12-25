-- Chapitre 03 : tris, distinct, TOP et pagination.
USE [AdventureWorks2025];
SELECT ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ListPrice DESC, ProductID ASC;
SELECT DISTINCT Color
FROM Production.Product
ORDER BY Color ASC;
SELECT TOP (8) ProductID, ProductNumber, Name, ListPrice
FROM Production.Product
ORDER BY ListPrice DESC, ProductID ASC;
-- Page 1 (5 lignes)
SELECT ProductID, Name
FROM Production.Product
ORDER BY ProductID ASC
OFFSET 0 ROWS FETCH NEXT 5 ROWS ONLY;
-- Page 2 (5 lignes)
SELECT ProductID, Name
FROM Production.Product
ORDER BY ProductID ASC
OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY;
