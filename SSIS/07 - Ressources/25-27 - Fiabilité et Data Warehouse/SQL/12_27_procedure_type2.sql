/* LAB : changement Type 2 chronologique. SCD tardives et corrections retroactives : hors perimetre. */
USE SSIS_Lab;
GO
CREATE OR ALTER PROCEDURE dbo.usp_DW27_AppliquerType2
 @CodeDevise NVARCHAR(10),@Libelle NVARCHAR(100),@DateEffet DATE
AS
BEGIN
 SET NOCOUNT ON;SET XACT_ABORT ON;
 IF NULLIF(LTRIM(RTRIM(@CodeDevise)),N'') IS NULL OR
    NULLIF(LTRIM(RTRIM(@Libelle)),N'') IS NULL OR @DateEffet IS NULL
   THROW 52710,N'Parametre SCD invalide.',1;
 BEGIN TRY
  BEGIN TRAN;
  DECLARE @Key INT=NULL,@Ancien NVARCHAR(100),@Debut DATE;
  SELECT @Key=DeviseHistKey,@Ancien=Libelle,@Debut=ValidFrom
  FROM dbo.DW27_DimDeviseHist WITH(UPDLOCK,HOLDLOCK)
  WHERE CodeDeviseNet=@CodeDevise AND IsCurrent=1;
  IF @Key IS NULL
  BEGIN
   IF EXISTS(SELECT 1 FROM dbo.DW27_DimDeviseHist WHERE CodeDeviseNet=@CodeDevise)
      THROW 52711,N'Ancienne devise sans version courante : corriger le calendrier.',1;
   INSERT dbo.DW27_DimDeviseHist(CodeDeviseNet,Libelle,ValidFrom,ValidTo,IsCurrent)
   VALUES(@CodeDevise,@Libelle,@DateEffet,NULL,1);
  END
  ELSE IF @Ancien<>@Libelle
  BEGIN
   IF @DateEffet<=@Debut THROW 52712,N'DateEffet non posterieure a ValidFrom.',1;
   UPDATE dbo.DW27_DimDeviseHist SET IsCurrent=0,ValidTo=@DateEffet WHERE DeviseHistKey=@Key;
   INSERT dbo.DW27_DimDeviseHist(CodeDeviseNet,Libelle,ValidFrom,ValidTo,IsCurrent)
   VALUES(@CodeDevise,@Libelle,@DateEffet,NULL,1);
  END;
  -- Identique : pas de modification, la relance reste sans nouvelle version.
  COMMIT;
 END TRY
 BEGIN CATCH
  IF XACT_STATE()<>0 ROLLBACK;
  THROW;
 END CATCH;
END;
GO
/* APRES initialisation, volontairement sur labo :
EXEC dbo.usp_DW27_AppliquerType2 N'EUR',N'Euro - libellé actualisé','2026-10-06';
EXEC dbo.usp_DW27_AppliquerType2 N'CHF',N'Franc suisse','2026-10-06';
*/
