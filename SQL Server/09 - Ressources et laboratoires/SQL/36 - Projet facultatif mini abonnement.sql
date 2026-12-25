-- Projet 06 : variante du modèle commercial, exclusivement sur la base LBD.
-- Ce fichier est une proposition de correction non destructrice du schéma.
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'dbo.Ex18_Offre', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex18_Offre (
        OffreID int IDENTITY(1,1) NOT NULL,
        Code nvarchar(30) NOT NULL,
        Libelle nvarchar(100) NOT NULL,
        Mensualite decimal(10,2) NOT NULL,
        CONSTRAINT PK_Ex18_Offre PRIMARY KEY (OffreID),
        CONSTRAINT UQ_Ex18_Offre_Code UNIQUE (Code),
        CONSTRAINT CK_Ex18_Offre_Mensualite CHECK (Mensualite >= 0)
    );
END;
GO
IF OBJECT_ID(N'dbo.Ex18_Abonnement', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Ex18_Abonnement (
        AbonnementID int IDENTITY(1,1) NOT NULL,
        ClientID int NOT NULL,
        OffreID int NOT NULL,
        DateDebut date NOT NULL,
        CONSTRAINT PK_Ex18_Abonnement PRIMARY KEY (AbonnementID),
        CONSTRAINT FK_Ex18_Abonnement_Client FOREIGN KEY (ClientID)
            REFERENCES dbo.Client (ClientID),
        CONSTRAINT FK_Ex18_Abonnement_Offre FOREIGN KEY (OffreID)
            REFERENCES dbo.Ex18_Offre (OffreID),
        CONSTRAINT UQ_Ex18_Abonnement_ClientOffreDate
            UNIQUE (ClientID, OffreID, DateDebut)
    );
END;
GO
INSERT INTO dbo.Ex18_Offre (Code, Libelle, Mensualite)
SELECT N'START', N'Demarrage', 12.90
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.Ex18_Offre WHERE Code = N'START'
);

INSERT INTO dbo.Ex18_Offre (Code, Libelle, Mensualite)
SELECT N'PRO', N'Professionnel', 29.90
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.Ex18_Offre WHERE Code = N'PRO'
);

INSERT INTO dbo.Ex18_Abonnement (ClientID, OffreID, DateDebut)
SELECT c.ClientID, o.OffreID, CONVERT(date, '20260120', 112)
FROM dbo.Client AS c
CROSS JOIN dbo.Ex18_Offre AS o
WHERE c.Email = N'ada.martin@example.test'
  AND o.Code = N'PRO'
  AND NOT EXISTS (
      SELECT 1 FROM dbo.Ex18_Abonnement AS a
      WHERE a.ClientID = c.ClientID
        AND a.OffreID = o.OffreID
        AND a.DateDebut = CONVERT(date, '20260120', 112)
  );

SELECT c.Email, o.Code, o.Mensualite, a.DateDebut
FROM dbo.Ex18_Abonnement AS a
INNER JOIN dbo.Client AS c ON c.ClientID = a.ClientID
INNER JOIN dbo.Ex18_Offre AS o ON o.OffreID = a.OffreID
ORDER BY c.Email, o.Code, a.DateDebut;
