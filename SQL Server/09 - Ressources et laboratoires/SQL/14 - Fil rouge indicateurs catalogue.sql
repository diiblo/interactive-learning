-- Fil rouge étape 03 : cinq indicateurs, aucune écriture.
USE [AdventureWorks2025];

-- 1. Taille du catalogue.
SELECT COUNT(*) AS NombreProduits,
       COUNT(Color) AS ProduitsAvecCouleur,
       COUNT(DISTINCT Color) AS CouleursDistinctes
FROM Production.Product;

-- 2. Indicateurs de tarif catalogue, pas de chiffre d'affaires.
SELECT COUNT(*) AS NombreTarifes, MIN(ListPrice) AS PrixMin,
       MAX(ListPrice) AS PrixMax,
       CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
FROM Production.Product
WHERE ListPrice > 0;

-- 3. Couleurs y compris NULL.
SELECT Color, COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY Color
ORDER BY NombreProduits DESC, Color ASC;

-- 4. Catégories de personnes.
SELECT PersonType, COUNT(*) AS NombrePersonnes
FROM Person.Person
GROUP BY PersonType
ORDER BY PersonType ASC;

-- 5. Classement des couleurs parmi les produits tarifés.
SELECT TOP (5) Color, COUNT(*) AS NombreTarifes,
       CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
FROM Production.Product
WHERE ListPrice > 0
GROUP BY Color
HAVING COUNT(*) >= 10
ORDER BY NombreTarifes DESC, Color ASC;
