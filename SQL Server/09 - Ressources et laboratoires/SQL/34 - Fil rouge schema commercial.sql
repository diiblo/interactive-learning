-- Corrigé jalon 09 — Vérifier la structure en lecture seule.
USE [LBD_GestionCommerciale];
SELECT DB_NAME() AS BaseActive;
SELECT name AS TablePresente
FROM sys.tables
WHERE name IN (N'Client', N'Produit', N'Commande', N'LigneCommande')
ORDER BY name;

SELECT fk.name AS NomFK,
       OBJECT_NAME(fk.parent_object_id) AS Enfant,
       OBJECT_NAME(fk.referenced_object_id) AS Parent
FROM sys.foreign_keys AS fk
WHERE OBJECT_NAME(fk.parent_object_id) IN (N'Commande', N'LigneCommande')
ORDER BY Enfant, NomFK;

SELECT name AS ContrainteCHECK,
       OBJECT_NAME(parent_object_id) AS TableConcernee,
       definition
FROM sys.check_constraints
WHERE OBJECT_NAME(parent_object_id) IN (N'Produit', N'Commande', N'LigneCommande')
ORDER BY TableConcernee, name;
