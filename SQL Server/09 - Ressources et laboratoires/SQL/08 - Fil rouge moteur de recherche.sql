-- Fil rouge : étape 02, quatre recherches réutilisables.
-- La base AdventureWorks2025 est consultée sans modification.
USE [AdventureWorks2025];

-- Recherche 1 : couleurs et tranche premium.
SELECT TOP (10) ProductID, ProductNumber, Name, Color, ListPrice
FROM Production.Product
WHERE Color IN ('Black', 'Red')
  AND ListPrice BETWEEN 500 AND 2000
ORDER BY ListPrice DESC, ProductID ASC;

-- Recherche 2 : noms Road avec une couleur connue.
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Name LIKE 'Road%'
  AND Color IS NOT NULL
ORDER BY ProductID ASC;

-- Recherche 3 : couleur manquante ou prix à zéro.
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color IS NULL OR ListPrice = 0
ORDER BY ProductID ASC;

-- Recherche 4 : employés avec un préfixe de nom.
SELECT TOP (10) BusinessEntityID, FirstName, LastName, PersonType
FROM Person.Person
WHERE PersonType = 'EM'
  AND LastName LIKE 'Sm%'
ORDER BY BusinessEntityID ASC;
