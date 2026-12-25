/* DDL LAB uniquement. Aucune opération sur DW26_, DW27_ ou AdventureWorks. */
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.DW28_BenchLignes',N'U') IS NULL
 CREATE TABLE dbo.DW28_BenchLignes(
  LotSynth INT NOT NULL,
  FichierSource NVARCHAR(128) NOT NULL,
  Ligne INT NOT NULL,
  CodeDeviseNet NVARCHAR(10) NOT NULL,
  DateTaux DATE NOT NULL,
  TauxMoyen DECIMAL(12,4) NOT NULL,
  TauxCloture DECIMAL(12,4) NOT NULL,
  CanalNet NVARCHAR(20) NOT NULL,
  CONSTRAINT PK_DW28_Bench PRIMARY KEY (LotSynth,FichierSource,Ligne)
 );
IF OBJECT_ID(N'dbo.DW28_MesuresPerf',N'U') IS NULL
 CREATE TABLE dbo.DW28_MesuresPerf(
  MesureId INT IDENTITY(1,1) PRIMARY KEY,
  Variante NVARCHAR(60) NOT NULL,
  Iteration TINYINT NOT NULL,
  DebutUtc DATETIME2(3) NOT NULL,
  DureeMillisecondes BIGINT NOT NULL CHECK(DureeMillisecondes>0),
  NbLignes INT NOT NULL CHECK(NbLignes>=0),
  NbRejets INT NOT NULL CHECK(NbRejets>=0),
  MachineNote NVARCHAR(200) NULL,
  CONSTRAINT UQ_DW28_Variante_Iteration UNIQUE(Variante,Iteration)
 );
GO
