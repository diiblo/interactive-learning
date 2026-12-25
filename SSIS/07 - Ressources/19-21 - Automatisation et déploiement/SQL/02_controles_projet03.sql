/* CONTROLES : lecture seule. Le package doit avoir exécuté l'import réellement.
   Le jeu de référence est strictement A=7, B=8, C=6 (21 lignes).
*/
USE SSIS_Lab;
GO
SELECT CASE WHEN RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv' THEN N'A'
            WHEN RIGHT(FichierSource,LEN(N'taux_lot_B.csv'))=N'taux_lot_B.csv' THEN N'B'
            WHEN RIGHT(FichierSource,LEN(N'taux_lot_C.csv'))=N'taux_lot_C.csv' THEN N'C' END AS Lot,
 COUNT(*) AS NbLignes
FROM dbo.TauxProjet03
GROUP BY CASE WHEN RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv' THEN N'A'
              WHEN RIGHT(FichierSource,LEN(N'taux_lot_B.csv'))=N'taux_lot_B.csv' THEN N'B'
              WHEN RIGHT(FichierSource,LEN(N'taux_lot_C.csv'))=N'taux_lot_C.csv' THEN N'C' END;
SELECT TOP (15) ExecutionId,Etat,FichierSource,NbLignes,DateLog
FROM dbo.JournalProjet03 ORDER BY JournalId DESC;
GO
DECLARE @A INT=(SELECT COUNT(*) FROM dbo.TauxProjet03 WHERE RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv');
DECLARE @B INT=(SELECT COUNT(*) FROM dbo.TauxProjet03 WHERE RIGHT(FichierSource,LEN(N'taux_lot_B.csv'))=N'taux_lot_B.csv');
DECLARE @C INT=(SELECT COUNT(*) FROM dbo.TauxProjet03 WHERE RIGHT(FichierSource,LEN(N'taux_lot_C.csv'))=N'taux_lot_C.csv');
IF @A<>7 THROW 51911,N'Lot A != 7',1;
IF @B<>8 THROW 51912,N'Lot B != 8',1;
IF @C<>6 THROW 51913,N'Lot C != 6',1;
IF @A+@B+@C<>21 THROW 51914,N'Total != 21',1;
IF (SELECT COUNT(*) FROM dbo.TauxProjet03)<>21
    THROW 51915,N'Des donnees hors reference subsistent dans TauxProjet03.',1;
DECLARE @Id NVARCHAR(36);
SELECT TOP (1) @Id = ExecutionId FROM dbo.JournalProjet03
GROUP BY ExecutionId ORDER BY MAX(JournalId) DESC;
IF @Id IS NULL THROW 51916,N'Aucun lancement dans JournalProjet03.',1;
IF (SELECT COUNT(*) FROM dbo.JournalProjet03 WHERE ExecutionId=@Id AND Etat=N'SUCCES')<>3
    THROW 51917,N'Dernier lancement incomplet : 3 succes attendus.',1;
IF (SELECT SUM(NbLignes) FROM dbo.JournalProjet03 WHERE ExecutionId=@Id AND Etat=N'SUCCES')<>21
    THROW 51918,N'Dernier lancement : somme journal differente de 21.',1;
SELECT @Id AS ExecutionIdAudite,N'AUDIT SQL OK : 7+8+6, 3 succes, total 21' AS Resultat;
GO
