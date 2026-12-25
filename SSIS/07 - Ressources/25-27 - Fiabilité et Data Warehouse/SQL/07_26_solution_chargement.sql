/* CORRIGE SQL LAB : charge la photographie des faits depuis TauxProjet03.
   Executer uniquement apres preparation des 3 dimensions et verification des sources. */
USE SSIS_Lab;
GO
SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRAN;
 DECLARE @Attendu INT = (SELECT COUNT(*) FROM dbo.TauxProjet03);
 IF @Attendu<=0 THROW 52610,N'Source vide.',1;
 IF EXISTS(
  SELECT 1 FROM dbo.TauxProjet03 t
  LEFT JOIN dbo.DW26_DimDevise d ON d.CodeDeviseNet=t.CodeDeviseNet
  LEFT JOIN dbo.DW26_DimDate j ON j.DateTaux=t.DateTaux
  LEFT JOIN dbo.DW26_DimCanal c ON c.CanalNet=t.CanalNet
  WHERE d.DeviseKey IS NULL OR j.DateKey IS NULL OR c.CanalKey IS NULL)
    THROW 52611,N'Dimension manquante : fait non charge.',1;
 DELETE FROM dbo.DW26_FactTaux; -- laboratoire seulement, dans la meme transaction
 INSERT dbo.DW26_FactTaux(FichierSource,Ligne,DeviseKey,DateKey,CanalKey,TauxMoyen,TauxCloture)
 SELECT t.FichierSource,t.Ligne,d.DeviseKey,j.DateKey,c.CanalKey,t.TauxMoyen,t.TauxCloture
 FROM dbo.TauxProjet03 t
 JOIN dbo.DW26_DimDevise d ON d.CodeDeviseNet=t.CodeDeviseNet
 JOIN dbo.DW26_DimDate j ON j.DateTaux=t.DateTaux
 JOIN dbo.DW26_DimCanal c ON c.CanalNet=t.CanalNet;
 IF (SELECT COUNT(*) FROM dbo.DW26_FactTaux)<>@Attendu THROW 52612,N'Volume de faits incorrect.',1;
 COMMIT;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK;
 THROW;
END CATCH;
GO
