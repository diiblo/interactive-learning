/* LECTURE SEULE. Droits du principal courant, aucun GRANT/CREATE LOGIN. */
USE SSIS_Lab;
GO
SELECT ORIGINAL_LOGIN() AS LoginOriginel, SUSER_SNAME() AS LoginContexte,
       USER_NAME() AS UtilisateurBD, IS_MEMBER(N'db_owner') AS DbOwner,
       IS_MEMBER(N'db_datareader') AS DbDataReader,
       IS_MEMBER(N'db_datawriter') AS DbDataWriter;
SELECT N'dbo.TauxProjet03' AS Objet, HAS_PERMS_BY_NAME(N'dbo.TauxProjet03',N'OBJECT',N'SELECT') AS PeutLire,
       HAS_PERMS_BY_NAME(N'dbo.TauxProjet03',N'OBJECT',N'INSERT') AS PeutInserer;
-- Les permissions SSISDB varient selon le catalogue, le dossier et le principal.
-- A exécuter séparément dans SSISDB avec un compte autorisé si nécessaire.
