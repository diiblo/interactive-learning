/* CORRIGE SQL LAB - Ne pas confondre execution SQL de reference et preuve SSIS.
   Condition : les dates doivent appartenir a exactement UNE version. */
USE SSIS_Lab;
GO
SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRAN;
 DECLARE @NbSource INT=(SELECT COUNT(*) FROM dbo.TauxProjet03);
 IF @NbSource<=0 THROW 52720,N'Pas de source.',1;
 IF EXISTS (
   SELECT 1 FROM dbo.TauxProjet03 t
   OUTER APPLY (SELECT COUNT(*) Nb FROM dbo.DW27_DimDeviseHist h
     WHERE h.CodeDeviseNet=t.CodeDeviseNet AND t.DateTaux>=h.ValidFrom
       AND (h.ValidTo IS NULL OR t.DateTaux<h.ValidTo)) v
   WHERE v.Nb<>1) THROW 52721,N'Une observation ne correspond pas a une version unique.',1;
 IF EXISTS (
   SELECT 1 FROM dbo.TauxProjet03 t
   LEFT JOIN dbo.DW26_DimDate d ON d.DateTaux=t.DateTaux
   LEFT JOIN dbo.DW26_DimCanal c ON c.CanalNet=t.CanalNet
   WHERE d.DateKey IS NULL OR c.CanalKey IS NULL)
  THROW 52722,N'Dimension date ou canal absente.',1;
 DELETE FROM dbo.DW27_FactTaux; -- cible de LAB et dans une transaction seulement
 INSERT dbo.DW27_FactTaux(FichierSource,Ligne,DeviseHistKey,DateKey,CanalKey,TauxMoyen,TauxCloture)
 SELECT t.FichierSource,t.Ligne,h.DeviseHistKey,d.DateKey,c.CanalKey,t.TauxMoyen,t.TauxCloture
 FROM dbo.TauxProjet03 t
 JOIN dbo.DW27_DimDeviseHist h ON h.CodeDeviseNet=t.CodeDeviseNet
     AND t.DateTaux>=h.ValidFrom AND (h.ValidTo IS NULL OR t.DateTaux<h.ValidTo)
 JOIN dbo.DW26_DimDate d ON d.DateTaux=t.DateTaux
 JOIN dbo.DW26_DimCanal c ON c.CanalNet=t.CanalNet;
 IF (SELECT COUNT(*) FROM dbo.DW27_FactTaux)<>@NbSource
   THROW 52723,N'Difference de volume apres historisation.',1;
 COMMIT;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK;
 THROW;
END CATCH;
GO
