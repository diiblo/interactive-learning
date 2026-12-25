-- Chapitre 19 : exécuter 37 juste avant pour repartir d'une copie intacte.
-- Ecrit SEULEMENT dans les tables Ex19_* du laboratoire.
USE [LBD_GestionCommerciale];
GO
-- PRÉVISUALISER la portée de chaque opération.
SELECT Reference, PrixCatalogue, Actif
FROM dbo.Ex19_Produit
WHERE Reference IN (N'CLAV-001', N'CASQ-004');
-- Corriger une valeur absolue ; OUTPUT montre avant / après.
UPDATE dbo.Ex19_Produit
SET PrixCatalogue = 44.90
OUTPUT DELETED.Reference,
       DELETED.PrixCatalogue AS AncienPrix,
       INSERTED.PrixCatalogue AS NouveauPrix
WHERE Reference = N'CLAV-001';
-- Désactivation sans suppression physique.
UPDATE dbo.Ex19_Produit
SET Actif = 0
WHERE Reference = N'CASQ-004';
SELECT Reference, PrixCatalogue, Actif
FROM dbo.Ex19_Produit ORDER BY Reference;
-- Attention : ne pas supprimer le produit 101 lié à une réservation.
-- Supprimer uniquement la référence 104 non réservée.
DELETE FROM dbo.Ex19_Produit
OUTPUT DELETED.Reference AS ReferenceSupprimee
WHERE Reference = N'CASQ-004';
SELECT COUNT(*) AS Restants FROM dbo.Ex19_Produit;
