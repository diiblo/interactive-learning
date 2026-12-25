/* Contrôles du CSV de base après CH09, CH10, CH11 et CH12.
   Exécuter chaque bloc APRES le package indiqué ; toutes les tables sont sous SSIS_Lab. */
USE SSIS_Lab;
GO
-- PREREQUIS CH09, source unique de 7 lignes.
SELECT N'CH09_WEB' AS Source, COUNT(*) AS Total FROM dbo.TauxValidesWeb
UNION ALL SELECT N'CH09_AUTRES', COUNT(*) FROM dbo.TauxValidesAutres;
-- CH10 : 6 trouvées, 1 non trouvée (JPY, ligne 8), 7 au total.
SELECT N'LOOKUP_TROUVE' AS Sortie,COUNT(*) AS Total FROM dbo.TauxAvecReference
UNION ALL SELECT N'LOOKUP_SANS_REF', COUNT(*) FROM dbo.TauxSansReference;
SELECT Ligne,CodeDeviseNet FROM dbo.TauxSansReference ORDER BY Ligne;
-- Vérification des lignes du CH10 (pas de duplication ni de perte).
WITH V AS (
 SELECT Ligne FROM dbo.TauxAvecReference
 UNION ALL SELECT Ligne FROM dbo.TauxSansReference
)
SELECT COUNT(*) AS Total, COUNT(DISTINCT Ligne) AS Distinctes FROM V;
-- CH11 : 6 appariées, 1 côté source (9), 1 côté contrôle (99).
SELECT Statut,COUNT(*) AS NbLignes FROM dbo.TauxRapproches GROUP BY Statut ORDER BY Statut;
SELECT Ligne,LigneSource,LigneControle,TauxSource,TauxControle,Statut
FROM dbo.TauxRapproches ORDER BY Ligne;
-- Écart du taux sur les lignes communes ; ligne 3 = 0.0010.
SELECT Ligne,ABS(TauxSource-TauxControle) AS Ecart
FROM dbo.TauxRapproches WHERE Statut=N'APPARIE' ORDER BY Ligne;
-- CH12 : la synthèse doit reproduire le regroupement SQL.
SELECT Statut,NbLignes FROM dbo.SyntheseStatut ORDER BY Statut;
WITH A AS (SELECT Statut,CONVERT(BIGINT,COUNT(*)) AS N FROM dbo.TauxRapproches GROUP BY Statut)
SELECT A.Statut,A.N AS NbSource,S.NbLignes AS NbSSIS,
CASE WHEN S.NbLignes=A.N THEN N'OK' ELSE N'ECART' END AS Verification
FROM A LEFT JOIN dbo.SyntheseStatut S ON S.Statut=A.Statut;
SELECT (SELECT COUNT(*) FROM dbo.TauxRapproches) AS LignesRapprochees,
       (SELECT COALESCE(SUM(NbLignes),0) FROM dbo.SyntheseStatut) AS SommeSynthese;
