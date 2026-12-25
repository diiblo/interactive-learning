/* EXTRAITS pour les Execute SQL Task avec connexion OLE DB directement sur SSIS_Lab.
  NE PAS coller ce fichier complet dans une tâche. Copier une requête à la fois.
  OLE DB : chaque ? est positionnel : 0,1,... ; Input ; choisir type String compatible fournisseur.
  Tous les chemins sont des variables de package User::FichierCourant.
*/

/* CH16/CH17/CH18 — SQL : PurgerFichier
   Paramètre position 0 : User::FichierCourant (String/Unicode). */
DELETE FROM dbo.TauxBatch_16_18 WHERE FichierSource = ?;

/* CH16 — SQL : JournalSucces ; param 0 : User::FichierCourant ; param 1 : User::NbChargees (Int32). */
INSERT INTO dbo.JournalBatch_16_18 (FichierSource,Etape,Etat,NbLignes,Details)
VALUES (?,N'CH16',N'SUCCES',?,N'Data Flow termine ; succes et compteur positif');

/* CH16 — SQL : JournalVide ; param 0 : User::FichierCourant ; param 1 : User::NbChargees. */
INSERT INTO dbo.JournalBatch_16_18 (FichierSource,Etape,Etat,NbLignes,Details)
VALUES (?,N'CH16',N'VIDE',?,N'Data Flow termine sans ligne');

/* CH16 — SQL : JournalEchec ; param 0 : User::FichierCourant. */
INSERT INTO dbo.JournalBatch_16_18 (FichierSource,Etape,Etat,NbLignes,Details)
VALUES (?,N'CH16',N'ECHEC',NULL,N'Echec de la tache import ; consulter journal SSIS');

/* CH17 — SQL : JournalSucces ; param 0 : User::FichierCourant ; param 1 : User::NbChargees. */
INSERT INTO dbo.JournalBatch_16_18 (FichierSource,Etape,Etat,NbLignes,Details)
VALUES (?,N'CH17',N'SUCCES',?,N'Import Foreach');

/* CH17 — SQL : JournalEchec ; param 0 : User::FichierCourant. */
INSERT INTO dbo.JournalBatch_16_18 (FichierSource,Etape,Etat,NbLignes,Details)
VALUES (?,N'CH17',N'ECHEC',NULL,N'Echec durant Foreach');

/* CH18_VERIFIER — VerifierNombre. Param 0 : User::FichierCourant ; param 1 : User::NbChargees.
   Mettre ResultSet=None. Une exception SQL fait échouer la tâche. */
DECLARE @Fichier NVARCHAR(512) = ?;
DECLARE @Attendu INT = ?;
DECLARE @Observe INT = (SELECT COUNT(*) FROM dbo.TauxBatch_16_18 WHERE FichierSource=@Fichier);
IF @Observe <> @Attendu
    THROW 51618, N'Ecart entre Row Count et table SQL.', 1;

/* CH18 — SQL : JournalSucces ; param 0 : User::FichierCourant ; param 1 : User::NbChargees. */
INSERT INTO dbo.JournalBatch_16_18 (FichierSource,Etape,Etat,NbLignes,Details)
VALUES (?,N'CH18',N'SUCCES',?,N'Valide par compte SQL');

/* CH18 — SQL : JournalEchec ; param 0 : User::FichierCourant. */
INSERT INTO dbo.JournalBatch_16_18 (FichierSource,Etape,Etat,NbLignes,Details)
VALUES (?,N'CH18',N'ECHEC',NULL,N'Echec sequence ; consulter journal SSIS');
