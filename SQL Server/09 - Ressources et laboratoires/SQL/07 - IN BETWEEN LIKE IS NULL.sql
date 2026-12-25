-- Chapitre 06 — IN, BETWEEN, LIKE, IS NULL, et bornes temporelles.
USE [AdventureWorks2025];

-- 1. Plusieurs couleurs et un prix strictement positif.
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color IN ('Black', 'Red', 'Silver')
  AND ListPrice > 0
ORDER BY Color ASC, ProductID ASC;

-- 2. Prix de 100 à 500, bornes incluses.
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice BETWEEN 100 AND 500
ORDER BY ListPrice ASC, ProductID ASC;

-- 3. Début du nom Road.
SELECT TOP (12) ProductID, Name, ProductNumber
FROM Production.Product
WHERE Name LIKE 'Road%'
ORDER BY ProductID ASC;

-- 4. Noms de famille commençant par Sm.
SELECT TOP (15) BusinessEntityID, FirstName, LastName
FROM Person.Person
WHERE LastName LIKE 'Sm%'
ORDER BY LastName ASC, BusinessEntityID ASC;

-- 5. Couleur absente : IS NULL, et non = NULL.
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color IS NULL
ORDER BY ProductID ASC;

-- 6. Année entière de 2013, y compris toutes les heures du 31 décembre.
SELECT ProductID, Name, SellStartDate
FROM Production.Product
WHERE SellStartDate >= '20130101'
  AND SellStartDate < '20140101'
ORDER BY SellStartDate ASC, ProductID ASC;
