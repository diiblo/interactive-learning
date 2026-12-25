-- SQL Server Learning by Doing — Chapitre 18
-- Pré-requis : scripts 31 puis 32 ; écrire UNIQUEMENT dans LBD_GestionCommerciale.
-- Les gardes NOT EXISTS évitent de dupliquer les clés métier lors d'un rejeu
-- séquentiel. Les contraintes UNIQUE restent la garantie d'intégrité réelle.
USE [LBD_GestionCommerciale];
GO

IF OBJECT_ID(N'dbo.Client', N'U') IS NULL
 OR OBJECT_ID(N'dbo.Produit', N'U') IS NULL
 OR OBJECT_ID(N'dbo.Commande', N'U') IS NULL
 OR OBJECT_ID(N'dbo.LigneCommande', N'U') IS NULL
BEGIN
    THROW 50001, N'Les quatre tables métier manquent : exécute le script 32.', 1;
END;
GO

-- Clients : ne jamais prédire les valeurs générées pour ClientID.
INSERT INTO dbo.Client (Nom, Email)
SELECT v.Nom, v.Email
FROM (VALUES
    (N'Ada Martin', N'ada.martin@example.test'),
    (N'Mehdi Diallo', N'mehdi.diallo@example.test'),
    (N'Lina Chen', N'lina.chen@example.test')
) AS v(Nom, Email)
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.Client AS c WHERE c.Email = v.Email
);

-- Produits et leurs prix catalogue initiaux.
INSERT INTO dbo.Produit (Reference, Libelle, PrixCatalogue)
SELECT v.Reference, v.Libelle, v.PrixCatalogue
FROM (VALUES
    (N'CLAV-001', N'Clavier USB', CAST(39.90 AS decimal(10,2))),
    (N'SOUR-002', N'Souris optique', CAST(19.50 AS decimal(10,2))),
    (N'ECR-003', N'Ecran 24 pouces', CAST(149.00 AS decimal(10,2)))
) AS v(Reference, Libelle, PrixCatalogue)
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.Produit AS p WHERE p.Reference = v.Reference
);

-- Deux commandes : retrouver le client par la clé métier unique.
INSERT INTO dbo.Commande
    (NumeroCommande, ClientID, DateCommande, Statut)
SELECT v.NumeroCommande, c.ClientID, v.DateCommande, v.Statut
FROM (VALUES
    (N'COM-001', N'ada.martin@example.test', CONVERT(date, '20260110', 112), N'Confirmee'),
    (N'COM-002', N'mehdi.diallo@example.test', CONVERT(date, '20260111', 112), N'Confirmee')
) AS v(NumeroCommande, Email, DateCommande, Statut)
INNER JOIN dbo.Client AS c ON c.Email = v.Email
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.Commande AS co
    WHERE co.NumeroCommande = v.NumeroCommande
);

-- Détails : références métier -> deux IDs réellement présents.
INSERT INTO dbo.LigneCommande
    (CommandeID, ProduitID, Quantite, PrixUnitaire)
SELECT co.CommandeID, p.ProduitID, v.Quantite, v.PrixUnitaire
FROM (VALUES
    (N'COM-001', N'CLAV-001', 2, CAST(39.90 AS decimal(10,2))),
    (N'COM-001', N'SOUR-002', 1, CAST(19.50 AS decimal(10,2))),
    (N'COM-002', N'ECR-003', 1, CAST(149.00 AS decimal(10,2)))
) AS v(NumeroCommande, Reference, Quantite, PrixUnitaire)
INNER JOIN dbo.Commande AS co ON co.NumeroCommande = v.NumeroCommande
INNER JOIN dbo.Produit AS p ON p.Reference = v.Reference
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.LigneCommande AS l
    WHERE l.CommandeID = co.CommandeID
      AND l.ProduitID = p.ProduitID
);

-- Vérifier par clés métier, pas par IDENTITY supposé.
SELECT co.NumeroCommande,
       COUNT(*) AS ReferencesDifferentes,
       SUM(l.Quantite) AS QuantiteTotale,
       SUM(l.Quantite * l.PrixUnitaire) AS MontantCommande
FROM dbo.Commande AS co
INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
GROUP BY co.NumeroCommande
ORDER BY co.NumeroCommande;
-- Base vierge non modifiée : COM-001 2 / 3 / 99.30 ; COM-002 1 / 1 / 149.00
