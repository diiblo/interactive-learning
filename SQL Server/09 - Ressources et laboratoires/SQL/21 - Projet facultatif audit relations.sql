-- AdventureWorks2025 OLTP — Corrigé de projet
-- Lecture seule ; comparer les valeurs réellement observées dans SSMS.

USE [AdventureWorks2025];
>
-- 1. Nombre de produits rattachés à chaque catégorie présente.
SELECT c.ProductCategoryID, c.Name AS Categorie,
       COUNT(*) AS NombreProduits
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
INNER JOIN Production.ProductCategory AS c
    ON s.ProductCategoryID = c.ProductCategoryID
GROUP BY c.ProductCategoryID, c.Name
ORDER BY NombreProduits DESC, c.ProductCategoryID;
>
-- 2. Inclure les sous-catégories avec zéro produit.
SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
       COUNT(p.ProductID) AS NombreProduits
FROM Production.ProductSubcategory AS s
LEFT JOIN Production.Product AS p
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
GROUP BY s.ProductSubcategoryID, s.Name
ORDER BY NombreProduits, s.ProductSubcategoryID;
>
-- 3. Produits sans ligne de commande.
SELECT p.ProductID, p.Name, p.ListPrice
FROM Production.Product AS p
WHERE NOT EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;
>
-- 4. Prix supérieur à la moyenne des produits tarifés du même groupe.
SELECT p.ProductID, p.Name, p.ProductSubcategoryID, p.ListPrice
FROM Production.Product AS p
WHERE p.ProductSubcategoryID IS NOT NULL
  AND p.ListPrice > 0
  AND p.ListPrice > (
      SELECT AVG(q.ListPrice)
      FROM Production.Product AS q
      WHERE q.ProductSubcategoryID = p.ProductSubcategoryID
        AND q.ListPrice > 0
  )
ORDER BY p.ProductSubcategoryID, p.ListPrice DESC, p.ProductID;
