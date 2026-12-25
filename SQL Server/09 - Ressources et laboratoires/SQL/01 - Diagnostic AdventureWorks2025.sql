-- Chapitre 01 : vérifier le contexte et lire de vraies tables.
-- SQL Server 2025 / AdventureWorks2025 OLTP, en lecture seule.
USE [AdventureWorks2025];
SELECT DB_NAME() AS BaseActive;
SELECT Name AS NomDuProduit FROM Production.Product;
SELECT FirstName FROM Person.Person;
