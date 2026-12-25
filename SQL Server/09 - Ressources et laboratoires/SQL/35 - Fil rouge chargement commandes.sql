-- Corrigé jalon 10 — Exécuter APRÈS le script 33.
-- Toutes les requêtes ci-dessous sont en lecture seule, en labo.
USE [LBD_GestionCommerciale];

-- 1. Audit clients et produits de démonstration.
SELECT ClientID, Nom, Email
FROM dbo.Client
WHERE Email IN (N'ada.martin@example.test',
                N'mehdi.diallo@example.test',
                N'lina.chen@example.test')
ORDER BY Email;

SELECT ProduitID, Reference, Libelle, PrixCatalogue
FROM dbo.Produit
WHERE Reference IN (N'CLAV-001', N'SOUR-002', N'ECR-003')
ORDER BY Reference;

-- 2. Audit des commandes et de leur véritable client.
SELECT co.NumeroCommande, cl.Nom, co.DateCommande, co.Statut
FROM dbo.Commande AS co
INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
ORDER BY co.NumeroCommande;

-- 3. Détails, prix historiques et agrégats par commande.
SELECT co.NumeroCommande, p.Reference, l.Quantite, l.PrixUnitaire,
       l.Quantite * l.PrixUnitaire AS MontantLigne
FROM dbo.LigneCommande AS l
INNER JOIN dbo.Commande AS co ON co.CommandeID = l.CommandeID
INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
ORDER BY co.NumeroCommande, p.Reference;

SELECT co.NumeroCommande,
       COUNT(*) AS ReferencesDifferentes,
       SUM(l.Quantite) AS Unites,
       SUM(l.Quantite * l.PrixUnitaire) AS TotalHistorique
FROM dbo.Commande AS co
INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
GROUP BY co.NumeroCommande
ORDER BY co.NumeroCommande;
