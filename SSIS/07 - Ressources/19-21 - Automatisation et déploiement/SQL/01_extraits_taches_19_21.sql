/* EXTRAITS INDEPENDANTS d'Execute SQL Task : COPIER UNE SEULE REQUETE PAR TACHE.
   Connexion OLE DB vers SSIS_Lab ; ResultSet=None ; PAS de GO dans le task.
   Chaque ? est un paramètre positionnel (0,1...). Le fournisseur peut nécessiter
   le type VARCHAR/NVARCHAR approprié pour les variables String SSIS.
*/

/* SQL_PurgerFichier : 0=User::FichierCourant (String), Input. */
DELETE FROM dbo.TauxProjet03 WHERE FichierSource = ?;

/* SQL_VerifierNombre : 0=User::FichierCourant (String), 1=User::NbChargees (Int32). */
DECLARE @Fichier NVARCHAR(512) = ?;
DECLARE @Attendu INT = ?;
DECLARE @Reel INT = (SELECT COUNT(*) FROM dbo.TauxProjet03 WHERE FichierSource=@Fichier);
IF @Attendu <= 0 THROW 51901,N'Aucune ligne chargee : pas de succes.',1;
IF @Reel <> @Attendu THROW 51902,N'Ecart entre compteur SSIS et table cible.',1;

/* SQL_JournalSucces : 0=User::ExecutionId (String), 1=User::FichierCourant (String),
   2=User::NbChargees (Int32). N'exécuter qu'après contrôle SQL et copie archive. */
INSERT INTO dbo.JournalProjet03 (ExecutionId,FichierSource,Etat,NbLignes)
VALUES (?, ?, N'SUCCES', ?);

/* Exemple : un lancement différent génère un nouvel ExecutionId AVANT Foreach.
   Ne réutilise pas cet INSERT pour fabriquer des preuves sans exécution SSIS. */
