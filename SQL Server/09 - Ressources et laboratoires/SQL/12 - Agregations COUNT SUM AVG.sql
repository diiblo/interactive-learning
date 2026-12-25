-- Chapitre 08 - Statistiques globales de lecture seule.
USE [AdventureWorks2025];

SELECT COUNT(*) AS NombreProduits,
       COUNT(Color) AS CouleursRenseignees,
       COUNT(DISTINCT Color) AS CouleursDifferentes
FROM Production.Product;

SELECT COUNT(*) AS ProduitsTarifes,
       MIN(ListPrice) AS PrixMinimum,
       MAX(ListPrice) AS PrixMaximum,
       CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen,
       SUM(ListPrice) AS SommePrixCatalogue
FROM Production.Product
WHERE ListPrice > 0;

SELECT COUNT(*) AS ProduitsSansCouleur
FROM Production.Product
WHERE Color IS NULL;
