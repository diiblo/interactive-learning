-- SQL Server — Learning by Doing V12 — Partie 5
-- Base autorisée : LBD_GestionCommerciale. AdventureWorks2025 est en lecture seule.
-- Prérequis : scripts 31, 32, 33 ; exécuter les scripts de cette partie dans leur ordre pédagogique.

-- Vue durable de contrôle ; aucun DML dans la base commerciale métier.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER VIEW dbo.vw_LBD_FR24_ImportDiagnostic
AS
 WITH Converties AS (
  SELECT ImportID,Reference,Libelle,PrixTexte,
         TRY_CONVERT(decimal(10,2),PrixTexte) AS Prix
  FROM dbo.Ex32_ImportProduit
 ), C AS (
  SELECT *,COUNT(*) OVER(PARTITION BY Reference) AS Nb FROM Converties
 )
 SELECT ImportID,Reference,Libelle,PrixTexte,
    CASE WHEN Prix IS NULL THEN N'Prix illisible'
         WHEN Prix<0 THEN N'Prix négatif'
         WHEN Nb>1 THEN N'Référence en double'
         ELSE N'OK' END AS Diagnostic
 FROM C;
GO
SELECT Diagnostic,COUNT(*) AS Lignes
FROM dbo.vw_LBD_FR24_ImportDiagnostic
GROUP BY Diagnostic ORDER BY Diagnostic;
SELECT ImportID,Reference,Diagnostic FROM dbo.vw_LBD_FR24_ImportDiagnostic ORDER BY ImportID;
