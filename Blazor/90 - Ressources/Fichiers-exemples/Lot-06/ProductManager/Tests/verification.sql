-- Sur une base locale de développement uniquement.
SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = 'dbo' AND TABLE_TYPE = 'BASE TABLE';

SELECT MigrationId FROM dbo.__EFMigrationsHistory ORDER BY MigrationId;
SELECT Id, Nom FROM dbo.Categories ORDER BY Id;

SELECT p.Id, p.Nom, p.Prix, p.Stock, c.Nom AS Categorie
FROM dbo.Produits p JOIN dbo.Categories c ON c.Id = p.CategorieId
ORDER BY p.Id;
