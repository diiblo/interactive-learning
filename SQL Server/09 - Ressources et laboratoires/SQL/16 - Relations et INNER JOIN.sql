-- AdventureWorks2025 OLTP — Chapitre 09
-- Solutions de référence, à consulter APRES avoir essayé les ateliers.
-- Ces requêtes sont exclusivement en lecture seule.

-- Atelier 09.1 : Associer produit et sous-catégorie
USE [AdventureWorks2025];
SELECT TOP (12) p.ProductID, p.Name AS Produit,
       s.Name AS SousCategorie
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
ORDER BY p.ProductID;

-- Atelier 09.2 : Retrouver la catégorie de chaque produit
USE [AdventureWorks2025];
SELECT TOP (20) p.ProductID, p.Name AS Produit,
       s.Name AS SousCategorie, c.Name AS Categorie
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
INNER JOIN Production.ProductCategory AS c
    ON s.ProductCategoryID = c.ProductCategoryID
ORDER BY p.ProductID;

-- Atelier 09.3 : Filtrer sur une table jointe
USE [AdventureWorks2025];
SELECT p.ProductID, p.Name AS Produit,
       s.Name AS SousCategorie
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE s.Name LIKE N'Road%'
ORDER BY s.Name, p.ProductID;

-- Atelier 09.4 : Comparer produits rattachés et produits sans sous-catégorie
USE [AdventureWorks2025];
SELECT COUNT(*) AS AvecSousCategorieDeclaree
FROM Production.Product
WHERE ProductSubcategoryID IS NOT NULL;

SELECT COUNT(*) AS AvecCorrespondance
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID;

-- Atelier 09.5 : Décomposer une commande
USE [AdventureWorks2025];
SELECT TOP (15) h.SalesOrderID, d.SalesOrderDetailID,
       h.OrderDate, d.ProductID, d.OrderQty
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.SalesOrderDetail AS d
    ON h.SalesOrderID = d.SalesOrderID
ORDER BY h.SalesOrderID, d.SalesOrderDetailID;

-- Atelier 09.6 : Compter les produits par catégorie
USE [AdventureWorks2025];
SELECT c.ProductCategoryID, c.Name AS Categorie,
       COUNT(*) AS NombreProduits
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
INNER JOIN Production.ProductCategory AS c
    ON s.ProductCategoryID = c.ProductCategoryID
GROUP BY c.ProductCategoryID, c.Name
ORDER BY NombreProduits DESC, c.ProductCategoryID;

-- Atelier 09.7 : Éviter de compter une commande plusieurs fois
USE [AdventureWorks2025];
SELECT COUNT(*) AS LignesDeCommande,
       COUNT(DISTINCT h.SalesOrderID) AS CommandesDistinctes
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.SalesOrderDetail AS d
    ON h.SalesOrderID = d.SalesOrderID;
