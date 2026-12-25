-- Chapitre 04 — WHERE : exécute les requêtes une à une après lecture du cours.
-- Toutes les opérations sont en lecture seule dans AdventureWorks2025.
USE [AdventureWorks2025];

-- 1. Prix catalogue supérieur à 1000.
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice > 1000
ORDER BY ListPrice DESC, ProductID ASC;

-- 2. Une couleur précise.
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color = 'Black'
ORDER BY ProductID ASC;

-- 3. Prix nul, dix premières références identifiées.
SELECT TOP (10) ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice = 0
ORDER BY ProductID ASC;

-- 4. Type de personne : employé.
SELECT TOP (10) BusinessEntityID, FirstName, LastName, PersonType
FROM Person.Person
WHERE PersonType = 'EM'
ORDER BY BusinessEntityID ASC;

-- 5. Borne de date incluse.
SELECT TOP (10) ProductID, Name, SellStartDate
FROM Production.Product
WHERE SellStartDate >= '20130101'
ORDER BY SellStartDate ASC, ProductID ASC;
