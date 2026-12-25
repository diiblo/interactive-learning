-- Projet facultatif 02 : audit de la qualité des fiches, sans modification.
USE [AdventureWorks2025];

-- 1a. Fiches totales et avec couleur.
SELECT COUNT(*) AS TotalProduits,
       COUNT(Color) AS ProduitsAvecCouleur
FROM Production.Product;

-- 1b. Fiches sans couleur.
SELECT COUNT(*) AS ProduitsSansCouleur
FROM Production.Product
WHERE Color IS NULL;

-- 2. Répartition selon le statut produit fini.
SELECT FinishedGoodsFlag, COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY FinishedGoodsFlag
ORDER BY FinishedGoodsFlag ASC;

-- 3. Tarif moyen par couleur.
SELECT Color, COUNT(*) AS NombreProduits,
       CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
FROM Production.Product
WHERE ListPrice > 0
GROUP BY Color
ORDER BY Color ASC;

-- 4. Plus fortes catégories couleur + produit fini.
SELECT TOP (10) Color, FinishedGoodsFlag,
       COUNT(*) AS NombreProduits
FROM Production.Product
WHERE ListPrice > 0
GROUP BY Color, FinishedGoodsFlag
HAVING COUNT(*) >= 5
ORDER BY NombreProduits DESC, Color ASC, FinishedGoodsFlag ASC;
