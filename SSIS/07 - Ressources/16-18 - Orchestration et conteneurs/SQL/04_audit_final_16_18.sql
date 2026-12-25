/* Audit STRICT du jeu de référence des chapitres 17/18.
   Exécuter APRÈS exécution effective de CH18 sur les trois CSV du sous-dossier Entree.
   N'est PAS une simulation d'exécution : ne charge aucune donnée.
   Les critères portent sur les seules lignes dont le suffixe est l'un des trois CSV canoniques,
   afin qu'un test invalide laissé dans un autre dossier n'invalide pas à tort les 21 lignes de base.
*/
USE SSIS_Lab;
GO
;WITH Ref AS (
    SELECT Ligne,FichierSource,
           CASE WHEN RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv' THEN N'A'
                WHEN RIGHT(FichierSource,LEN(N'taux_lot_B.csv'))=N'taux_lot_B.csv' THEN N'B'
                WHEN RIGHT(FichierSource,LEN(N'taux_lot_C.csv'))=N'taux_lot_C.csv' THEN N'C'
           END AS Lot
    FROM dbo.TauxBatch_16_18
)
SELECT Lot,COUNT(*) AS Nb FROM Ref WHERE Lot IS NOT NULL GROUP BY Lot ORDER BY Lot;
SELECT Etape,Etat,FichierSource,NbLignes,DateLog
FROM dbo.JournalBatch_16_18 WHERE Etape=N'CH18' ORDER BY JournalId DESC;
GO
DECLARE @A INT=(SELECT COUNT(*) FROM dbo.TauxBatch_16_18
    WHERE RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv');
DECLARE @B INT=(SELECT COUNT(*) FROM dbo.TauxBatch_16_18
    WHERE RIGHT(FichierSource,LEN(N'taux_lot_B.csv'))=N'taux_lot_B.csv');
DECLARE @C INT=(SELECT COUNT(*) FROM dbo.TauxBatch_16_18
    WHERE RIGHT(FichierSource,LEN(N'taux_lot_C.csv'))=N'taux_lot_C.csv');
IF @A<>7 THROW 51631,N'CH18 : fichier A doit avoir 7 lignes.',1;
IF @B<>8 THROW 51632,N'CH18 : fichier B doit avoir 8 lignes.',1;
IF @C<>6 THROW 51633,N'CH18 : fichier C doit avoir 6 lignes.',1;
IF @A+@B+@C<>21 THROW 51634,N'CH18 : total de reference doit valoir 21.',1;
IF EXISTS (
    SELECT 1 FROM dbo.TauxBatch_16_18
    WHERE RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv'
       OR RIGHT(FichierSource,LEN(N'taux_lot_B.csv'))=N'taux_lot_B.csv'
       OR RIGHT(FichierSource,LEN(N'taux_lot_C.csv'))=N'taux_lot_C.csv'
    GROUP BY FichierSource,Ligne HAVING COUNT(*) > 1
) THROW 51635,N'CH18 : doublons par fichier.',1;
IF NOT EXISTS (SELECT 1 FROM dbo.JournalBatch_16_18
    WHERE Etape=N'CH18' AND Etat=N'SUCCES' AND NbLignes=7
      AND RIGHT(FichierSource,LEN(N'taux_lot_A.csv'))=N'taux_lot_A.csv')
   THROW 51636,N'CH18 : journal succes A absent.',1;
IF NOT EXISTS (SELECT 1 FROM dbo.JournalBatch_16_18
    WHERE Etape=N'CH18' AND Etat=N'SUCCES' AND NbLignes=8
      AND RIGHT(FichierSource,LEN(N'taux_lot_B.csv'))=N'taux_lot_B.csv')
   THROW 51637,N'CH18 : journal succes B absent.',1;
IF NOT EXISTS (SELECT 1 FROM dbo.JournalBatch_16_18
    WHERE Etape=N'CH18' AND Etat=N'SUCCES' AND NbLignes=6
      AND RIGHT(FichierSource,LEN(N'taux_lot_C.csv'))=N'taux_lot_C.csv')
   THROW 51638,N'CH18 : journal succes C absent.',1;
SELECT N'OK - Jeu de reference 16-18 : A=7, B=8, C=6, total=21, journaux CH18 presents' AS Resultat;
