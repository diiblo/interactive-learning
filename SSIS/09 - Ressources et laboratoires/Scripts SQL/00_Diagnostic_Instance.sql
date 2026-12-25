-- Chapitre 02 : diagnostic d'instance, LECTURE SEULE.
-- A exécuter depuis SSMS sur l'instance cible. Ne modifie rien.
SELECT
    @@SERVERNAME AS NomServeur,
    CAST(SERVERPROPERTY('ProductVersion') AS nvarchar(128)) AS VersionMoteur,
    CAST(SERVERPROPERTY('Edition') AS nvarchar(128)) AS Edition,
    DB_NAME() AS BaseCourante;
GO
SELECT name, state_desc
FROM sys.databases
WHERE name IN (N'AdventureWorksDW2025', N'AdventureWorks2025')
ORDER BY name;
GO
SELECT CASE WHEN DB_ID(N'AdventureWorksDW2025') IS NULL
            THEN N'ABSENTE : restaurer la sauvegarde DW officielle'
            ELSE N'PRESENTE : poursuivre avec le script 01' END AS DiagnosticDW;
GO
