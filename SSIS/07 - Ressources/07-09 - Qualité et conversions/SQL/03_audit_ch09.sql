USE SSIS_Lab;
GO
/* Après CH09 avec le CSV de BASE et après nettoyage des sorties. */
DECLARE @Web INT = (SELECT COUNT(*) FROM dbo.TauxValidesWeb);
DECLARE @Autres INT = (SELECT COUNT(*) FROM dbo.TauxValidesAutres);
DECLARE @Metier INT = (SELECT COUNT(*) FROM dbo.RejetsMetier);
DECLARE @Quarantaine INT = (SELECT COUNT(*) FROM dbo.TauxQuarantaine);
DECLARE @Techniques INT = (SELECT COUNT(*) FROM dbo.RejetsTechniques);
SELECT @Web AS Web, @Autres AS Autres, @Metier AS RejetsMetier,
       @Quarantaine AS Quarantaine, @Techniques AS RejetsTechniques,
       @Web+@Autres+@Metier+@Quarantaine+@Techniques AS TotalRendu,
       CASE WHEN @Web=3 AND @Autres=4 AND @Metier=3 AND @Quarantaine=0
                     AND @Techniques=2 THEN 'CONFORME CSV BASE'
            ELSE 'ECART A ANALYSER' END AS Bilan;
GO
/* Conservation exacte de chaque ligne : zéro doublon entre les cinq sorties. */
WITH Toutes AS (
    SELECT Ligne AS Numero FROM dbo.TauxValidesWeb
    UNION ALL SELECT Ligne FROM dbo.TauxValidesAutres
    UNION ALL SELECT Ligne FROM dbo.RejetsMetier
    UNION ALL SELECT Ligne FROM dbo.TauxQuarantaine
    UNION ALL SELECT TRY_CONVERT(INT,LigneSource) FROM dbo.RejetsTechniques
)
SELECT Numero, COUNT(*) AS Apparitions
FROM Toutes
GROUP BY Numero HAVING COUNT(*) <> 1;
GO
/* Contrôle de l'ensemble des numéros attendus 1..12, pas seulement du total. */
WITH Attendus AS (
    SELECT Numero FROM (VALUES (1),(2),(3),(4),(5),(6),(7),(8),(9),(10),(11),(12)) V(Numero)
), Obtenus AS (
    SELECT Ligne AS Numero FROM dbo.TauxValidesWeb
    UNION ALL SELECT Ligne FROM dbo.TauxValidesAutres
    UNION ALL SELECT Ligne FROM dbo.RejetsMetier
    UNION ALL SELECT Ligne FROM dbo.TauxQuarantaine
    UNION ALL SELECT TRY_CONVERT(INT,LigneSource) FROM dbo.RejetsTechniques
)
SELECT 'MANQUANT' AS Nature, A.Numero
FROM Attendus A WHERE NOT EXISTS (SELECT 1 FROM Obtenus O WHERE O.Numero=A.Numero)
UNION ALL
SELECT 'INATTENDU', O.Numero
FROM Obtenus O WHERE O.Numero IS NULL
      OR NOT EXISTS (SELECT 1 FROM Attendus A WHERE A.Numero=O.Numero);
GO
/* Les deux requêtes d'audit doivent renvoyer ZERO ligne pour le CSV de base. */
