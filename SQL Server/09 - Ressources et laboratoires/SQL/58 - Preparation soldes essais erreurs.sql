-- CH26. Création et initialisation NON DESTRUCTIVE de deux comptes fictifs.
-- Aucun objet de commandes historiques n'est modifié.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex26_Solde', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex26_Solde
    (
        Code nvarchar(20) NOT NULL CONSTRAINT PK_Ex26_Solde PRIMARY KEY,
        Solde decimal(12,2) NOT NULL,
        CONSTRAINT CK_Ex26_Solde_NonNegatif CHECK (Solde >= 0)
    );
END;
GO
INSERT INTO dbo.Ex26_Solde (Code, Solde)
SELECT v.Code, v.Solde
FROM (VALUES (N'EX26-A', CAST(100.00 AS decimal(12,2))),
             (N'EX26-B', CAST(50.00 AS decimal(12,2)))) AS v(Code, Solde)
WHERE NOT EXISTS
(SELECT 1 FROM dbo.Ex26_Solde AS x WHERE x.Code = v.Code);
SELECT Code, Solde FROM dbo.Ex26_Solde ORDER BY Code;
