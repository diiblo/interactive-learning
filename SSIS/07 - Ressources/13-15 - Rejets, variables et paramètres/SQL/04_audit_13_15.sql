/* Audit final STRICT. À exécuter une fois CH13, CH14, CH15 BASE et VARIANTE terminés.
   Teste les données attendues des CSV de base et le nombre de lignes par lot. */
USE SSIS_Lab;
GO
SELECT TypeRejet,COUNT(*) AS N
FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE'
GROUP BY TypeRejet ORDER BY TypeRejet;
SELECT LotId,COUNT(*) AS N,COUNT(DISTINCT Ligne) AS NbDistinctes
FROM dbo.TauxChargementVariable
WHERE LotId=N'CH14_BASE' GROUP BY LotId;
SELECT LotId,COUNT(*) AS N,COUNT(DISTINCT Ligne) AS NbDistinctes
FROM dbo.TauxChargementParam
WHERE LotId IN (N'CH15_BASE',N'CH15_VARIANTE') GROUP BY LotId;
SELECT LotId,Chapitre,NbChargees FROM dbo.BilanExecutionLot WHERE LotId=N'CH14_BASE';
GO
IF (SELECT COUNT(*) FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE')<>6
    THROW 50320, N'CH13 : total rejeté attendu 6.',1;
IF (SELECT COUNT(*) FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE' AND TypeRejet=N'TECHNIQUE')<>2
    THROW 50321, N'CH13 : techniques attendu 2.',1;
IF (SELECT COUNT(*) FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE' AND TypeRejet=N'METIER')<>3
    THROW 50322, N'CH13 : métier attendu 3.',1;
IF (SELECT COUNT(*) FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE' AND TypeRejet=N'REFERENCE')<>1
    THROW 50323, N'CH13 : référence attendu 1.',1;
IF EXISTS (SELECT 1 FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE' AND TypeRejet<>N'TECHNIQUE' AND (ErrorCode IS NOT NULL OR ErrorColumn IS NOT NULL))
    THROW 50324, N'CH13 : ErrorCode doit rester NULL hors erreurs techniques.',1;
IF (SELECT COUNT(DISTINCT LigneSource) FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE')<>6
    THROW 50325, N'CH13 : identifiants source attendus tous distincts.',1;
IF (SELECT COUNT(*) FROM dbo.TauxChargementVariable WHERE LotId=N'CH14_BASE')<>7
    THROW 50326, N'CH14 : 7 lignes attendues.',1;
IF NOT EXISTS (SELECT 1 FROM dbo.BilanExecutionLot WHERE LotId=N'CH14_BASE' AND Chapitre=14 AND NbChargees=7)
    THROW 50327, N'CH14 : bilan attend 7 lignes.',1;
IF (SELECT COUNT(*) FROM dbo.TauxChargementParam WHERE LotId=N'CH15_BASE')<>7
    THROW 50328, N'CH15 base : 7 lignes attendues.',1;
IF (SELECT COUNT(*) FROM dbo.TauxChargementParam WHERE LotId=N'CH15_VARIANTE')<>8
    THROW 50329, N'CH15 variante : 8 lignes attendues.',1;
IF EXISTS (SELECT 1 FROM dbo.TauxChargementParam WHERE LotId=N'CH15_BASE' AND Ligne=13)
    THROW 50330, N'CH15 base : ligne 13 inattendue.',1;
IF NOT EXISTS (SELECT 1 FROM dbo.TauxChargementParam WHERE LotId=N'CH15_VARIANTE' AND Ligne=13)
    THROW 50331, N'CH15 variante : ligne 13 absente.',1;
SELECT N'OK - LOT 13-15 VALIDE SUR LE JEU DE BASE' AS Resultat;
