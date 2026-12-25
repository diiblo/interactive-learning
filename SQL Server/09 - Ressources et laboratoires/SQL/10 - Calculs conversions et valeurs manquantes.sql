-- Chapitre 07 - Calculs, texte, conversions et NULL.
USE [AdventureWorks2025];

-- Écart entre tarif catalogue et coût standard (non bénéfice net).
SELECT TOP (15) ProductID, Name, ListPrice, StandardCost,
       ListPrice - StandardCost AS EcartTheorique
FROM Production.Product
ORDER BY ProductID ASC;

-- Prix théorique majoré de 8 % avec deux décimales.
SELECT TOP (12) ProductID, ListPrice,
       CAST(ROUND(ListPrice * 1.08, 2) AS decimal(12,2)) AS PrixMajore
FROM Production.Product
ORDER BY ProductID ASC;

-- Nom complet en consultation.
SELECT TOP (10) BusinessEntityID,
       CONCAT(FirstName, ' ', LastName) AS NomComplet,
       UPPER(LastName) AS NomMajuscules
FROM Person.Person
ORDER BY BusinessEntityID ASC;

-- Rendre les couleurs absentes lisibles.
SELECT TOP (10) ProductID, Color,
       COALESCE(Color, N'Non renseignée') AS CouleurAffichee
FROM Production.Product
ORDER BY ProductID ASC;

-- Conversion de textes fictifs : une seule ligne, aucun FROM requis.
SELECT TRY_CONVERT(decimal(8,2), '149.90') AS Valide,
       TRY_CONVERT(decimal(8,2), 'inconnu') AS Impossible;

-- Protection contre les divisions par zéro.
SELECT TOP (15) ProductID, ListPrice,
       ROUND((ListPrice - StandardCost) * 100.0 /
             NULLIF(ListPrice, 0), 2) AS TauxEcartPourcent
FROM Production.Product
ORDER BY ProductID ASC;
