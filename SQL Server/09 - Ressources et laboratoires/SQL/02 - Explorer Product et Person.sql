-- Chapitre 02 : projections et alias en lecture seule.
USE [AdventureWorks2025];
SELECT ProductID, Name, ProductNumber, ListPrice FROM Production.Product;
SELECT ProductNumber AS [Référence produit], Name AS [Nom du produit],
       ListPrice AS [Prix catalogue]
FROM Production.Product;
SELECT BusinessEntityID AS Identifiant, FirstName AS Prenom,
       MiddleName AS DeuxiemePrenom, LastName AS Nom
FROM Person.Person;
-- Pour comparer toutes les colonnes avec une sélection :
SELECT * FROM Production.Product;
SELECT ProductID, ProductNumber, Name, Color FROM Production.Product;
