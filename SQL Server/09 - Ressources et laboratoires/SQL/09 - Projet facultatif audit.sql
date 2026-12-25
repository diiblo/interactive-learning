-- Projet de consolidation facultatif : audit descriptif du catalogue.
-- Aucune de ces requêtes ne permet à elle seule de conclure à une anomalie métier.
USE [AdventureWorks2025];

-- 1. Couleurs absentes.
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color IS NULL
ORDER BY ProductID ASC;

-- 2. Tranche de prix entre 0 et 100 inclus.
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice BETWEEN 0 AND 100
ORDER BY ListPrice ASC, ProductID ASC;

-- 3. Road présent quelque part dans le nom, prix positif.
SELECT TOP (20) ProductID, Name, ListPrice
FROM Production.Product
WHERE Name LIKE '%Road%'
  AND ListPrice > 0
ORDER BY ListPrice DESC, ProductID ASC;

-- 4. Noms de famille commençant par A ou B.
SELECT TOP (15) BusinessEntityID, FirstName, LastName
FROM Person.Person
WHERE LastName LIKE 'A%' OR LastName LIKE 'B%'
ORDER BY LastName ASC, BusinessEntityID ASC;
