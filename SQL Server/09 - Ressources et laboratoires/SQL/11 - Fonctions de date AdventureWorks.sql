-- Chapitre 07 - Dates de début de commercialisation, pas commandes.
USE [AdventureWorks2025];

SELECT TOP (12) ProductID, Name, SellStartDate,
       YEAR(SellStartDate) AS AnneeDebut,
       MONTH(SellStartDate) AS MoisDebut,
       DATEADD(day, 30, SellStartDate) AS DatePlusTrenteJours
FROM Production.Product
WHERE SellStartDate IS NOT NULL
ORDER BY SellStartDate ASC, ProductID ASC;

-- Résultat constant : 3 frontières de jours.
SELECT DATEDIFF(day, '20250101', '20250104') AS JoursEntreDeuxDates;
