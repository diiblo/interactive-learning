/* DDL LAB : journalisation manuelle. N'insérer que des résultats réellement constatés. */
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.DW30_Recette',N'U') IS NULL
 CREATE TABLE dbo.DW30_Recette(
  TestId NVARCHAR(10) NOT NULL,
  Tentative UNIQUEIDENTIFIER NOT NULL,
  DateMesureUtc DATETIME2(3) NOT NULL DEFAULT SYSUTCDATETIME(),
  Etat NVARCHAR(12) NOT NULL CHECK(Etat IN (N'REUSSI',N'ECHEC',N'BLOQUE')),
  Observation NVARCHAR(1000) NOT NULL,
  Preuve NVARCHAR(400) NULL,
  CONSTRAINT PK_DW30_Recette PRIMARY KEY(TestId,Tentative)
 );
-- Aucun test n'est prédéclaré « REUSSI ». Remplir APRÈS vérification réelle.
GO
