-- AdventureWorks2025 OLTP — Chapitre 10
-- Solutions de référence, à consulter APRES avoir essayé les ateliers.
-- Ces requêtes sont exclusivement en lecture seule.

-- Atelier 10.1 : Préserver toutes les fiches produits
USE [AdventureWorks2025];
SELECT TOP (20) p.ProductID, p.Name AS Produit,
       s.Name AS SousCategorie
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
ORDER BY p.ProductID;

-- Atelier 10.2 : Trouver les produits non classés
USE [AdventureWorks2025];
SELECT p.ProductID, p.Name
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE s.ProductSubcategoryID IS NULL
ORDER BY p.ProductID;

-- Atelier 10.3 : Comparer filtre ON et filtre WHERE
USE [AdventureWorks2025];
SELECT COUNT(*) AS ToutesFiches
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
   AND s.Name LIKE N'Mountain%';

SELECT COUNT(*) AS FichesMountain
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE s.Name LIKE N'Mountain%';

-- Atelier 10.4 : Compter correctement les sous-catégories vides
USE [AdventureWorks2025];
SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
       COUNT(p.ProductID) AS NombreProduits
FROM Production.ProductSubcategory AS s
LEFT JOIN Production.Product AS p
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
GROUP BY s.ProductSubcategoryID, s.Name
ORDER BY NombreProduits, s.ProductSubcategoryID;

-- Atelier 10.5 : Réécrire un LEFT JOIN en RIGHT JOIN
USE [AdventureWorks2025];
SELECT p.ProductID, p.Name AS Produit,
       s.Name AS SousCategorie
FROM Production.ProductSubcategory AS s
RIGHT JOIN Production.Product AS p
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
ORDER BY p.ProductID;

-- Atelier 10.6 : Observer les deux côtés d’un FULL JOIN
USE [AdventureWorks2025];
SELECT p.ProductID, s.ProductSubcategoryID
FROM Production.Product AS p
FULL OUTER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
ORDER BY p.ProductID, s.ProductSubcategoryID;

-- Atelier 10.7 : Conserver les personnes sans adresse connue
USE [AdventureWorks2025];
SELECT TOP (25) pe.BusinessEntityID, pe.FirstName,
       pe.LastName, ea.EmailAddress
FROM Person.Person AS pe
LEFT JOIN Person.EmailAddress AS ea
    ON pe.BusinessEntityID = ea.BusinessEntityID
ORDER BY pe.BusinessEntityID, ea.EmailAddressID;
