-- Projet 08. Période commerciale : seules commandes CONFIRMEES comptent.
-- Définition durable d'une procédure ; aucun INSERT / UPDATE / DELETE.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_P08_RapportPeriode
    @Debut date, @Fin date
AS
BEGIN
    SET NOCOUNT ON;
    IF @Debut IS NULL OR @Fin IS NULL OR @Debut > @Fin
        RETURN 2;
    SELECT co.NumeroCommande, co.DateCommande, c.Nom,
           COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS TotalHistorique
    FROM dbo.Commande AS co
    INNER JOIN dbo.Client AS c ON c.ClientID = co.ClientID
    LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.Statut = N'Confirmee'
      AND co.DateCommande >= @Debut AND co.DateCommande <= @Fin
    GROUP BY co.NumeroCommande, co.DateCommande, c.Nom
    ORDER BY co.DateCommande, co.NumeroCommande;
    RETURN 0;
END;
GO
DECLARE @Code int;
EXEC @Code = dbo.usp_LBD_P08_RapportPeriode
    @Debut = '20260110', @Fin = '20260111';
SELECT @Code AS CodePeriodeValide; -- 0, 2 commandes, total externe 248.30
EXEC @Code = dbo.usp_LBD_P08_RapportPeriode
    @Debut = '20260111', @Fin = '20260110';
SELECT @Code AS CodePeriodeInversee; -- 2, aucun rapport
EXEC @Code = dbo.usp_LBD_P08_RapportPeriode
    @Debut = '20270101', @Fin = '20270131';
SELECT @Code AS CodePeriodeVide; -- 0, aucune ligne sur jeu initial
GO
