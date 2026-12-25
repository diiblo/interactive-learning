-- Fil rouge 01 : vitrine en lecture seule, sans filtrage.
USE [AdventureWorks2025];
-- Mission 1 : catalogue de produits.
SELECT ProductID AS Identifiant,
       ProductNumber AS Reference,
       Name AS Produit,
       ListPrice AS PrixCatalogue
FROM Production.Product
ORDER BY ListPrice DESC, ProductID ASC;
-- Mission 2 : palette sans doublons.
SELECT DISTINCT Color AS Couleur
FROM Production.Product
ORDER BY Couleur ASC;
-- Mission 3 : dix premiers contacts par identifiant.
SELECT TOP (10) BusinessEntityID AS Identifiant,
       FirstName AS Prenom,
       LastName AS Nom
FROM Person.Person
ORDER BY BusinessEntityID ASC;
