-- Jalon 18. Une procédure transactionnelle de commande TEST.
-- Seuls les numéros commençant par COM-FR18- sont acceptés.
-- Ce script NE CRÉE PAS de commande, sauf si vous appelez explicitement
-- la procédure avec les paramètres valides ; seul un échec est testé en bas.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_FR18_EnregistrerCommande
    @Numero nvarchar(30),
    @Email nvarchar(255),
    @Reference nvarchar(30),
    @Quantite int,
    @Prix decimal(10,2)
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;
    -- Réserver l'espace d'entraînement, refuser les numéros métier historiques.
    IF @Numero IS NULL OR LEFT(@Numero, 9) <> N'COM-FR18-'
        THROW 50266, N'Numéro de commande non réservé à FR18.', 1;
    IF @Email IS NULL OR @Reference IS NULL OR @Quantite IS NULL
       OR @Prix IS NULL OR @Quantite <= 0 OR @Prix < 0
        THROW 50267, N'Paramètres de commande invalides.', 1;
    BEGIN TRY
        BEGIN TRANSACTION;
        IF NOT EXISTS (SELECT 1 FROM dbo.Client WHERE Email = @Email)
            THROW 50268, N'Client introuvable.', 1;
        IF NOT EXISTS (SELECT 1 FROM dbo.Produit WHERE Reference = @Reference)
            THROW 50269, N'Produit introuvable.', 1;
        IF EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
            THROW 50270, N'Numéro déjà utilisé.', 1;
        INSERT INTO dbo.Commande(NumeroCommande, ClientID, DateCommande, Statut)
        SELECT @Numero, ClientID, CONVERT(date, '20260220', 112), N'Brouillon'
        FROM dbo.Client WHERE Email = @Email;
        IF @@ROWCOUNT <> 1 THROW 50271, N'Insertion de commande incomplète.', 1;
        INSERT INTO dbo.LigneCommande(CommandeID, ProduitID, Quantite, PrixUnitaire)
        SELECT co.CommandeID, p.ProduitID, @Quantite, @Prix
        FROM dbo.Commande AS co
        CROSS JOIN dbo.Produit AS p
        WHERE co.NumeroCommande = @Numero AND p.Reference = @Reference;
        IF @@ROWCOUNT <> 1 THROW 50272, N'Ligne de commande introuvable.', 1;
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;
GO
-- Test d'échec attendu : aucune commande COM-FR18-ERR n'est créée.
BEGIN TRY
    EXEC dbo.usp_LBD_FR18_EnregistrerCommande
        @Numero = N'COM-FR18-ERR', @Email = N'inexistant@example.test',
        @Reference = N'CLAV-001', @Quantite = 1, @Prix = 39.90;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS CodeEchecAttendu, ERROR_MESSAGE() AS Message;
END CATCH;
SELECT NumeroCommande FROM dbo.Commande
WHERE NumeroCommande = N'COM-FR18-ERR';
-- Pour un test de réussite volontaire, utiliser COM-FR18-001 puis vérifier
-- les deux tables et conserver/annuler seulement après sauvegarde.
