/* DDL LAB. Les objets DW26 restent inchanges. */
IF DB_ID(N'SSIS_Lab') IS NULL THROW 52700,N'SSIS_Lab absente.',1;
GO
USE SSIS_Lab;
GO
IF OBJECT_ID(N'dbo.DW26_DimDevise',N'U') IS NULL THROW 52701,N'Faire le chapitre 26.',1;
GO
IF OBJECT_ID(N'dbo.DW27_DimDeviseHist',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.DW27_DimDeviseHist(
  DeviseHistKey INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_DW27_DevHist PRIMARY KEY,
  CodeDeviseNet NVARCHAR(10) NOT NULL,Libelle NVARCHAR(100) NOT NULL,
  ValidFrom DATE NOT NULL,ValidTo DATE NULL,IsCurrent BIT NOT NULL,
  CONSTRAINT CK_DW27_ValidDates CHECK(ValidTo IS NULL OR ValidTo>ValidFrom),
  CONSTRAINT CK_DW27_CurrentDates CHECK((IsCurrent=1 AND ValidTo IS NULL) OR (IsCurrent=0 AND ValidTo IS NOT NULL)),
  CONSTRAINT UQ_DW27_Code_From UNIQUE(CodeDeviseNet,ValidFrom)
 );
 CREATE UNIQUE INDEX UX_DW27_Code_Current ON dbo.DW27_DimDeviseHist(CodeDeviseNet) WHERE IsCurrent=1;
END;
IF OBJECT_ID(N'dbo.DW27_FactTaux',N'U') IS NULL
 CREATE TABLE dbo.DW27_FactTaux(
  FichierSource NVARCHAR(512) NOT NULL,Ligne INT NOT NULL,
  DeviseHistKey INT NOT NULL CONSTRAINT FK_DW27_Fact_Hist REFERENCES dbo.DW27_DimDeviseHist(DeviseHistKey),
  DateKey INT NOT NULL CONSTRAINT FK_DW27_Fact_Date REFERENCES dbo.DW26_DimDate(DateKey),
  CanalKey INT NOT NULL CONSTRAINT FK_DW27_Fact_Canal REFERENCES dbo.DW26_DimCanal(CanalKey),
  TauxMoyen DECIMAL(12,4) NOT NULL,TauxCloture DECIMAL(12,4) NOT NULL,
  CONSTRAINT PK_DW27_Fact PRIMARY KEY(FichierSource,Ligne));
GO
