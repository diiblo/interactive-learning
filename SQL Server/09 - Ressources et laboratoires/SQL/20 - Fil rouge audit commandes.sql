-- AdventureWorks2025 OLTP — Corrigé de projet
-- Lecture seule ; comparer les valeurs réellement observées dans SSMS.

USE [AdventureWorks2025];
>
-- 1. Présence dans au moins un détail de commande.
SELECT p.ProductID, p.Name, p.ListPrice
FROM Production.Product AS p
WHERE EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;
>
-- 2. Absence de détail.
SELECT p.ProductID, p.Name, p.ListPrice
FROM Production.Product AS p
WHERE NOT EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;
>
-- 3a. Nombre de produits associés à au moins un détail.
SELECT COUNT(*) AS AvecCommande
FROM Production.Product AS p
WHERE EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
);
>
-- 3b. Nombre sans détail.
SELECT COUNT(*) AS SansCommande
FROM Production.Product AS p
WHERE NOT EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
);
>
-- 3c. Nombre de fiches produits.
SELECT COUNT(*) AS TotalCatalogue
FROM Production.Product;
>
-- 4. Autre forme du contrôle d'absence.
SELECT p.ProductID, p.Name, p.ListPrice
FROM Production.Product AS p
LEFT JOIN Sales.SalesOrderDetail AS d
    ON p.ProductID = d.ProductID
WHERE d.SalesOrderDetailID IS NULL
ORDER BY p.ProductID;
>
-- 5. Prix au-dessus de la moyenne des références tarifées.
SELECT p.ProductID, p.Name, p.ListPrice
FROM Production.Product AS p
WHERE p.ListPrice > (
    SELECT AVG(q.ListPrice)
    FROM Production.Product AS q
    WHERE q.ListPrice > 0
)
ORDER BY p.ListPrice DESC, p.ProductID;
