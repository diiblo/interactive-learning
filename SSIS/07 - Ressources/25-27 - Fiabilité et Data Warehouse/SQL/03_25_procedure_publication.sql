/* LAB : Procedure a appeler UNIQUEMENT une fois que le transit est charge et l'archive controlee.
   Extrait SSIS OLE DB Execute SQL Task: EXEC dbo.usp_PublierFichier25 ?, ?, ?
   Params 0=User::ExecutionId, 1=User::FichierCourant, 2=User::NbChargees. */
USE SSIS_Lab;
GO
CREATE OR ALTER PROCEDURE dbo.usp_PublierFichier25
  @ExecutionId NVARCHAR(36), @FichierSource NVARCHAR(512), @NbAttendu INT
AS
BEGIN
 SET NOCOUNT ON;
 SET XACT_ABORT ON;
 IF NULLIF(LTRIM(RTRIM(@ExecutionId)),N'') IS NULL OR
    NULLIF(LTRIM(RTRIM(@FichierSource)),N'') IS NULL OR @NbAttendu IS NULL OR @NbAttendu <= 0
     THROW 52510,N'Identite du chargement ou nombre attendu invalide.',1;
 BEGIN TRY
   BEGIN TRAN;
   DECLARE @NbReel INT;
   SELECT @NbReel = COUNT(*) FROM dbo.StageTaux25 WITH (UPDLOCK,HOLDLOCK)
     WHERE ExecutionId=@ExecutionId AND FichierSource=@FichierSource;
   IF @NbReel <> @NbAttendu THROW 52511,N'Transit incomplet : publication refusee.',1;
   IF EXISTS (SELECT 1 FROM dbo.JournalProjet03 WITH (UPDLOCK,HOLDLOCK)
              WHERE ExecutionId=@ExecutionId AND FichierSource=@FichierSource)
      THROW 52512,N'Cette tentative a deja ete publiee ou journalisee.',1;
   DELETE FROM dbo.TauxProjet03 WHERE FichierSource=@FichierSource;
   INSERT dbo.TauxProjet03(FichierSource,Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet)
   SELECT FichierSource,Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
   FROM dbo.StageTaux25 WHERE ExecutionId=@ExecutionId AND FichierSource=@FichierSource;
   INSERT dbo.JournalProjet03(ExecutionId,FichierSource,Etat,NbLignes)
   VALUES (@ExecutionId,@FichierSource,N'SUCCES',@NbReel);
   COMMIT;
 END TRY
 BEGIN CATCH
   IF XACT_STATE()<>0 ROLLBACK;
   THROW;
 END CATCH;
END;
GO
