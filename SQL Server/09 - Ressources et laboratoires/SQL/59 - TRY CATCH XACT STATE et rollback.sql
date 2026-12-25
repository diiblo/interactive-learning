-- CH26. Tests atomiques : ROLLBACK même lorsque le transfert réussit.
USE [LBD_GestionCommerciale];
GO
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.Ex26_Solde SET Solde = Solde - 20 WHERE Code = N'EX26-A';
    UPDATE dbo.Ex26_Solde SET Solde = Solde + 20 WHERE Code = N'EX26-B';
    SELECT N'PENDANT' AS Moment, Code, Solde FROM dbo.Ex26_Solde ORDER BY Code;
    ROLLBACK TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
SELECT N'APRES' AS Moment, Code, Solde FROM dbo.Ex26_Solde ORDER BY Code;
GO
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.Ex26_Solde SET Solde = -1 WHERE Code = N'EX26-A';
    -- Normalement inaccessible : CK_Ex26_Solde_NonNegatif.
    ROLLBACK TRANSACTION;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErreurAttendue,
           ERROR_MESSAGE() AS MessageErreur,
           XACT_STATE() AS EtatAvantAnnulation;
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
END CATCH;
SELECT Code, Solde FROM dbo.Ex26_Solde ORDER BY Code;
