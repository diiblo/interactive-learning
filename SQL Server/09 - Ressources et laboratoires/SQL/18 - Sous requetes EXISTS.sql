-- AdventureWorks2025 OLTP — Chapitre 11
-- Solutions de référence, à consulter APRES avoir essayé les ateliers.
-- Ces requêtes sont exclusivement en lecture seule.

-- Atelier 11.1 : Dépasser le prix catalogue moyen
USE [AdventureWorks2025];
SELECT p.ProductID, p.Name, p.ListPrice
FROM Production.Product AS p
WHERE p.ListPrice > (
    SELECT AVG(q.ListPrice)
    FROM Production.Product AS q
    WHERE q.ListPrice > 0
)
ORDER BY p.ListPrice DESC, p.ProductID;

-- Atelier 11.2 : Sélectionner les sous-catégories par liste dynamique
USE [AdventureWorks2025];
SELECT p.ProductID, p.Name, p.ProductSubcategoryID
FROM Production.Product AS p
WHERE p.ProductSubcategoryID IN (
    SELECT s.ProductSubcategoryID
    FROM Production.ProductSubcategory AS s
    WHERE s.Name LIKE N'Mountain%'
)
ORDER BY p.ProductID;

-- Atelier 11.3 : Identifier les produits présents dans des commandes
USE [AdventureWorks2025];
SELECT p.ProductID, p.Name
FROM Production.Product AS p
WHERE EXISTS (
    SELECT 1
    FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;

-- Atelier 11.4 : Repérer les produits sans ligne de commande
USE [AdventureWorks2025];
SELECT p.ProductID, p.Name
FROM Production.Product AS p
WHERE NOT EXISTS (
    SELECT 1
    FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;

-- Atelier 11.5 : Contrôler la partition des produits commandés ou non
USE [AdventureWorks2025];
SELECT COUNT(*) AS ProduitsAvecCommande
FROM Production.Product AS p
WHERE EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
);

SELECT COUNT(*) AS ProduitsSansCommande
FROM Production.Product AS p
WHERE NOT EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
);

SELECT COUNT(*) AS TousLesProduits
FROM Production.Product;

-- Atelier 11.6 : Comparer un prix à sa sous-catégorie
USE [AdventureWorks2025];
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

-- Atelier 11.7 : Comparer deux façons de chercher les sous-catégories vides
USE [AdventureWorks2025];
SELECT s.ProductSubcategoryID, s.Name
FROM Production.ProductSubcategory AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM Production.Product AS p
    WHERE p.ProductSubcategoryID = s.ProductSubcategoryID
)
ORDER BY s.ProductSubcategoryID;

SELECT s.ProductSubcategoryID, s.Name
FROM Production.ProductSubcategory AS s
LEFT JOIN Production.Product AS p
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
WHERE p.ProductID IS NULL
ORDER BY s.ProductSubcategoryID;

-- Atelier 11.8 : Comprendre le piège de NOT IN et NULL
SELECT 2 AS Valeur
WHERE 2 NOT IN (1, 3);

SELECT 2 AS Valeur
WHERE 2 NOT IN (1, NULL);
