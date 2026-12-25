-- Chapitre 21 : exécuter le script 37 de réinitialisation Ex19 AVANT ce test.
-- Le premier UPDATE est annulé. Le second scénario contient une ERREUR FK
-- volontairement interceptée et sans écriture finale.
USE [LBD_GestionCommerciale];
GO
SELECT Reference, PrixCatalogue FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';
BEGIN TRANSACTION;
UPDATE dbo.Ex19_Produit
SET PrixCatalogue = 100.00
WHERE Reference = N'CLAV-001';
SELECT Reference, PrixCatalogue FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';
ROLLBACK TRANSACTION;
SELECT Reference, PrixCatalogue FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';
GO
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.Ex19_Produit
    SET PrixCatalogue = 45.00
    WHERE Reference = N'CLAV-001';
    INSERT INTO dbo.Ex19_Reservation (ReservationID, ProduitID)
    VALUES (900, 999999); -- 999999 absent : FK volontairement violée.
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    SELECT ERROR_NUMBER() AS ErreurAttendue;
END CATCH;
SELECT Reference, PrixCatalogue FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';
SELECT @@TRANCOUNT AS TransactionsOuvertes;
