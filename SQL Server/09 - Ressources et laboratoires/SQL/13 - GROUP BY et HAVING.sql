-- Chapitre 08 - Regrouper après WHERE et filtrer des groupes avec HAVING.
USE [AdventureWorks2025];

SELECT Color, COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY Color
ORDER BY Color ASC;

SELECT PersonType, COUNT(*) AS NombrePersonnes
FROM Person.Person
GROUP BY PersonType
ORDER BY NombrePersonnes DESC, PersonType ASC;

SELECT Color, FinishedGoodsFlag, COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY Color, FinishedGoodsFlag
ORDER BY Color ASC, FinishedGoodsFlag ASC;

SELECT TOP (5) Color,
       COUNT(*) AS NombreTarifes,
       CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
FROM Production.Product
WHERE ListPrice > 0
GROUP BY Color
HAVING COUNT(*) >= 10
ORDER BY NombreTarifes DESC, Color ASC;
