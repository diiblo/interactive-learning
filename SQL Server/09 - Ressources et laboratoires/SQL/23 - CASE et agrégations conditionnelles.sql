-- Chapitre 13 : CASE et agregations conditionnelles
-- AdventureWorks2025 OLTP, lecture seule.
USE [AdventureWorks2025];

-- Classer les prix.
SELECT TOP (20) ProductID, Name, ListPrice,
       CASE WHEN ListPrice = 0 THEN N'Sans prix'
            WHEN ListPrice > 0 AND ListPrice < 100 THEN N'Inférieur à 100'
            ELSE N'100 ou plus (ou valeur atypique)' END AS Niveau
FROM Production.Product
ORDER BY ProductID;

-- Canal des commandes.
SELECT TOP (15) SalesOrderID, OnlineOrderFlag,
       CASE OnlineOrderFlag WHEN 1 THEN N'En ligne'
                            WHEN 0 THEN N'Hors ligne'
                            ELSE N'Non déterminé' END AS Canal
FROM Sales.SalesOrderHeader
ORDER BY SalesOrderID;

-- NULL sur la couleur.
SELECT TOP (15) ProductID, Name, Color,
       CASE WHEN Color IS NULL THEN N'Non renseignée'
            ELSE Color END AS CouleurAffichee
FROM Production.Product
ORDER BY ProductID;

-- Partitions exhaustives : leur somme vaut Total.
SELECT SUM(CASE WHEN ListPrice > 0 THEN 1 ELSE 0 END) AS Positifs,
       SUM(CASE WHEN ListPrice = 0 THEN 1 ELSE 0 END) AS Zeros,
       SUM(CASE WHEN ListPrice < 0 THEN 1 ELSE 0 END) AS Negatifs,
       SUM(CASE WHEN ListPrice IS NULL THEN 1 ELSE 0 END) AS Absents,
       COUNT(*) AS Total
FROM Production.Product;

-- Classer et grouper : avant les CTE, il faut repeter CASE.
SELECT CASE WHEN ListPrice = 0 THEN N'Sans prix'
            ELSE N'Autres valeurs' END AS Segment,
       COUNT(*) AS Nombre
FROM Production.Product
GROUP BY CASE WHEN ListPrice = 0 THEN N'Sans prix'
              ELSE N'Autres valeurs' END
ORDER BY Segment;
