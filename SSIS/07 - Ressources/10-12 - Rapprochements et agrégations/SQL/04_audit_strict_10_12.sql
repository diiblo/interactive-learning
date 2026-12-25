/* Etat attendu BASE uniquement après une exécution complète 09→10→11→12.
   Interrompt le script si un contrôle ne passe pas. */
USE SSIS_Lab;
GO
IF (SELECT COUNT(*) FROM dbo.TauxValidesWeb) <> 3
 OR (SELECT COUNT(*) FROM dbo.TauxValidesAutres) <> 4
 THROW 50201, N'CH09 : 3 WEB + 4 autres requis. Rejouer le CSV de base.',1;
IF (SELECT COUNT(*) FROM dbo.TauxAvecReference) <> 6
 OR (SELECT COUNT(*) FROM dbo.TauxSansReference) <> 1
 OR NOT EXISTS (SELECT 1 FROM dbo.TauxSansReference WHERE Ligne=8 AND CodeDeviseNet=N'JPY')
 THROW 50202, N'CH10 : résultats Lookup incorrects.',1;
IF (SELECT COUNT(*) FROM dbo.ControleTauxExterne) <> 7
 OR NOT EXISTS (SELECT 1 FROM dbo.ControleTauxExterne WHERE Ligne=99)
 THROW 50203, N'CH11 : le CSV de contrôle de BASE attendu (7 lignes) est absent ou modifié.',1;
IF (SELECT COUNT(*) FROM dbo.TauxRapproches WHERE Statut=N'APPARIE') <> 6
 OR (SELECT COUNT(*) FROM dbo.TauxRapproches WHERE Statut=N'SOURCE_SEULE') <> 1
 OR (SELECT COUNT(*) FROM dbo.TauxRapproches WHERE Statut=N'CONTROLE_SEUL') <> 1
 OR NOT EXISTS (SELECT 1 FROM dbo.TauxRapproches WHERE Ligne=9 AND Statut=N'SOURCE_SEULE')
 OR NOT EXISTS (SELECT 1 FROM dbo.TauxRapproches WHERE Ligne=99 AND Statut=N'CONTROLE_SEUL')
 THROW 50204, N'CH11 : rapprochement incohérent.',1;
IF (SELECT COUNT(*) FROM dbo.SyntheseStatut) <> 3
 OR NOT EXISTS (SELECT 1 FROM dbo.SyntheseStatut WHERE Statut=N'APPARIE' AND NbLignes=6)
 OR NOT EXISTS (SELECT 1 FROM dbo.SyntheseStatut WHERE Statut=N'SOURCE_SEULE' AND NbLignes=1)
 OR NOT EXISTS (SELECT 1 FROM dbo.SyntheseStatut WHERE Statut=N'CONTROLE_SEUL' AND NbLignes=1)
 THROW 50205, N'CH12 : la synthèse ne correspond pas aux données.',1;
SELECT N'OK : audit strict chapitres 10 à 12 réussi' AS Verdict;
