-- CH27. Le trigger est permanent dans la BASE LABORATOIRE seulement.
-- Les mises à jour de démonstration sont annulées.
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER TRIGGER dbo.trg_LBD_Ex27_Stock_Audit
ON dbo.Ex27_Stock
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.Ex27_StockJournal (Reference, AncienStock, NouveauStock)
    SELECT i.Reference, d.Stock, i.Stock
    FROM inserted AS i
    INNER JOIN deleted AS d ON d.Reference = i.Reference
    WHERE i.Stock <> d.Stock;
END;
GO
BEGIN TRANSACTION;
UPDATE dbo.Ex27_Stock SET Stock = Stock + 2
WHERE Reference IN (N'EX27-A', N'EX27-B');
SELECT Reference, AncienStock, NouveauStock
FROM dbo.Ex27_StockJournal WHERE Reference IN (N'EX27-A', N'EX27-B')
ORDER BY Reference;
ROLLBACK TRANSACTION;
GO
SELECT Reference, Stock FROM dbo.Ex27_Stock ORDER BY Reference;
SELECT COUNT(*) AS EvenementsPersistants FROM dbo.Ex27_StockJournal;
