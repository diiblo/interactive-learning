-- Chapitre 05 — AND, OR, NOT et priorités des conditions.
USE [AdventureWorks2025];

-- 1. Couleur et prix obligatoires.
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color = 'Black' AND ListPrice > 500
ORDER BY ListPrice DESC, ProductID ASC;

-- 2. Deux couleurs possibles.
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color = 'Red' OR Color = 'Blue'
ORDER BY ProductID ASC;

-- 3. Prix obligatoire pour les deux couleurs : parenthèses nécessaires.
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE (Color = 'Red' OR Color = 'Black')
  AND ListPrice >= 800
ORDER BY ListPrice DESC, ProductID ASC;

-- 4. Négation d'une condition numérique.
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE NOT (ListPrice > 100)
ORDER BY ListPrice ASC, ProductID ASC;

-- 5. Deux types de personnes autorisés.
SELECT TOP (15) BusinessEntityID, FirstName, LastName, PersonType
FROM Person.Person
WHERE PersonType = 'EM' OR PersonType = 'SP'
ORDER BY BusinessEntityID ASC;
