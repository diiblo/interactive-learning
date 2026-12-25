-- AdventureWorks2025 OLTP — Corrigé de projet
-- Lecture seule ; comparer les valeurs réellement observées dans SSMS.

USE [AdventureWorks2025];
>
-- 1. Catalogue rattaché à une catégorie commerciale.
SELECT TOP (30)
       p.ProductID, p.Name AS Produit, p.ListPrice,
       s.ProductSubcategoryID, s.Name AS SousCategorie,
       c.ProductCategoryID, c.Name AS Categorie
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
INNER JOIN Production.ProductCategory AS c
    ON s.ProductCategoryID = c.ProductCategoryID
ORDER BY p.ProductID;
>
-- 2. Une ligne par produit, classé ou non.
SELECT p.ProductID, p.Name, s.Name AS SousCategorie
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
ORDER BY p.ProductID;
>
-- 3. Produits sans correspondance.
SELECT p.ProductID, p.Name, p.ListPrice
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE s.ProductSubcategoryID IS NULL
ORDER BY p.ProductID;
>
-- 4. Nombre réel de produits associés à chaque sous-catégorie.
SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
       COUNT(p.ProductID) AS NombreProduits
FROM Production.ProductSubcategory AS s
LEFT JOIN Production.Product AS p
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
GROUP BY s.ProductSubcategoryID, s.Name
ORDER BY NombreProduits DESC, s.ProductSubcategoryID;
