/* DDL LAB UNIQUEMENT - ne modifie pas les tables sources. */
IF DB_ID(N'SSIS_Lab') IS NULL THROW 52500,N'SSIS_Lab absente. Executer d abord le laboratoire precedents.',1;
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.TauxProjet03',N'U') IS NULL OR OBJECT_ID(N'dbo.JournalProjet03',N'U') IS NULL
 THROW 52501,N'Le Projet 03 doit etre prepare avant le chapitre 25.',1;
GO
IF OBJECT_ID(N'dbo.StageTaux25',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.StageTaux25(
   ExecutionId NVARCHAR(36) NOT NULL,
   FichierSource NVARCHAR(512) NOT NULL,
   Ligne INT NOT NULL,
   CodeDeviseNet NVARCHAR(10) NOT NULL,
   DateTaux DATE NOT NULL,
   TauxMoyen DECIMAL(12,4) NOT NULL,
   TauxCloture DECIMAL(12,4) NOT NULL,
   CanalNet NVARCHAR(20) NOT NULL,
   CONSTRAINT PK_StageTaux25 PRIMARY KEY(ExecutionId,FichierSource,Ligne)
 );
END;
GO
SELECT OBJECT_ID(N'dbo.StageTaux25',N'U') AS StageCreee;
