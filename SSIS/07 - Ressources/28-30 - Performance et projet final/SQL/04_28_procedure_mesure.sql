/* DDL LAB. Valeurs de durée à saisir uniquement depuis une mesure réelle. */
USE SSIS_Lab;
GO
CREATE OR ALTER PROCEDURE dbo.usp_DW28_EnregistrerMesure
 @Variante NVARCHAR(60), @Iteration TINYINT, @DebutUtc DATETIME2(3),
 @DureeMillisecondes BIGINT, @NbLignes INT, @NbRejets INT,@MachineNote NVARCHAR(200)=NULL
AS
BEGIN
 SET NOCOUNT ON;
 IF NULLIF(LTRIM(RTRIM(@Variante)),N'') IS NULL OR @Iteration NOT BETWEEN 1 AND 30
    OR @DureeMillisecondes<=0 OR @NbLignes<0 OR @NbRejets<0
  THROW 52802,N'Mesure invalide ou manquante.',1;
 INSERT dbo.DW28_MesuresPerf(Variante,Iteration,DebutUtc,DureeMillisecondes,NbLignes,NbRejets,MachineNote)
 VALUES(@Variante,@Iteration,@DebutUtc,@DureeMillisecondes,@NbLignes,@NbRejets,@MachineNote);
END;
GO
/* EXEMPLE NON EXECUTABLE SANS VRAIE MESURE :
 EXEC dbo.usp_DW28_EnregistrerMesure @Variante=N'FastLoad',@Iteration=1,
   @DebutUtc=...,@DureeMillisecondes=...,@NbLignes=21000,@NbRejets=0;
*/
