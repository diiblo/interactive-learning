/* CH25 : EXTRAITS INDEPENDANTS pour Execute SQL Task dans SSDT (connexion OLE DB / SSIS_Lab).
   NE PAS executer tout ce fichier d'un coup dans SSMS : '?' correspond aux parametres SSIS.
   Copier UNE section par tache, ResultSet=None, connexion a SSIS_Lab.
*/

/* SQL_PreparerTransit : 0=User::ExecutionId(String), 1=User::FichierCourant(String). */
DELETE FROM dbo.StageTaux25 WHERE ExecutionId=? AND FichierSource=?;

/* SQL_ValiderTransit : 0=ExecutionId,1=FichierCourant,2=NbChargees (Int32). */
DECLARE @RunId NVARCHAR(36)=?;
DECLARE @Fichier NVARCHAR(512)=?;
DECLARE @Nb INT=?;
IF @Nb IS NULL OR @Nb<=0 THROW 52520,N'Aucune ligne chargee dans le transit.',1;
IF (SELECT COUNT(*) FROM dbo.StageTaux25 WHERE ExecutionId=@RunId AND FichierSource=@Fichier)<>@Nb
 THROW 52521,N'Compteur SSIS != staging.',1;

/* SQL_PublierFichier25 : 0=ExecutionId,1=FichierCourant,2=NbChargees. */
EXEC dbo.usp_PublierFichier25 ?, ?, ?;

/* SQL_VerifierPublication : 0=ExecutionId,1=FichierCourant,2=NbChargees. */
DECLARE @RunId NVARCHAR(36)=?;
DECLARE @Fichier NVARCHAR(512)=?;
DECLARE @Nb INT=?;
IF (SELECT COUNT(*) FROM dbo.TauxProjet03 WHERE FichierSource=@Fichier)<>@Nb
 THROW 52522,N'Volume de cible incorrect.',1;
IF NOT EXISTS(SELECT 1 FROM dbo.JournalProjet03
              WHERE ExecutionId=@RunId AND FichierSource=@Fichier
              AND Etat=N'SUCCES' AND NbLignes=@Nb)
 THROW 52523,N'Journal SUCCES absent ou incoherent.',1;
