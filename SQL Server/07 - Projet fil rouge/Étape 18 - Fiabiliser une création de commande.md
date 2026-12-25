---
title: "Étape 18 — Fiabiliser une création de commande"
type: jalon
parcours: sql-server-lbd
partie: 4
ordre: 18
prerequis: 26
obligatoire: true
tags: [sql-server, fil-rouge, t-sql]
---

# Étape 18 — Fiabiliser une création de commande

> [!info] Fil rouge, obligatoire
> [[Chapitre 26 - Gérer les erreurs et fiabiliser les transactions|Chapitre 26]] · [[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** une création de commande doit créer l’en-tête et exactement une ligne ensemble, ou ne conserver aucun de ces éléments en cas d’échec.

**Environnement :** `LBD_GestionCommerciale`, préparé par les scripts `31` à `33`. `AdventureWorks2025` reste une base de consultation **en lecture seule**. Ce jalon utilise uniquement les notions déjà introduites jusqu'au chapitre 26.

## Contrat à respecter

1. Créer une procédure `dbo.usp_LBD_FR18_EnregistrerCommande` recevant numéro, email client, référence produit, quantité et prix historique.
2. **Refuser** les numéros qui ne commencent pas par `COM-FR18-` ; ne jamais toucher `COM-001` / `COM-002`.
3. Valider les paramètres et l’existence des clés métier.
4. `SET XACT_ABORT ON`, `TRY...CATCH`, transaction, contrôles de `@@ROWCOUNT` et `ROLLBACK` avec relance `THROW;` en cas d’échec.
5. Ne pas créer de commande automatiquement par l'installation du script : un essai de réussite doit être **volontaire** et documenté.

## Vérifications obligatoires

| Test | Résultat souhaité |
|---|---|
| Client inexistant | Erreur identifiée, aucune commande `COM-FR18-ERR` |
| Référence inexistante | Erreur et aucun en-tête orphelin |
| Numéro `COM-001` | Rejet avant transaction |
| Appel valide volontaire avec numéro réservé neuf | Une commande et une ligne, sans modification des commandes historiques |
| Réexécution avec même numéro | Rejet du doublon |

> [!question]- Travail autonome — Jalon 18
> Écris la solution dans un fichier `Jalon18.sql`. Exécute chaque test, conserve les résultats et justifie les cas limites. Ne lis le corrigé qu'après avoir essayé.

> [!tip]- Indice
> Relis la section centrale du chapitre 26, puis vérifie d'abord le contrat des paramètres et les effets sur les données avant de programmer.

> [!success]- Corrigé expliqué — Jalon 18
> ```sql
> USE [LBD_GestionCommerciale];
> GO
> CREATE OR ALTER PROCEDURE dbo.usp_LBD_FR18_EnregistrerCommande
>     @Numero nvarchar(30),
>     @Email nvarchar(255),
>     @Reference nvarchar(30),
>     @Quantite int,
>     @Prix decimal(10,2)
> AS
> BEGIN
>     SET NOCOUNT ON;
>     SET XACT_ABORT ON;
>     -- Réserver l'espace d'entraînement, refuser les numéros métier historiques.
>     IF @Numero IS NULL OR LEFT(@Numero, 9) <> N'COM-FR18-'
>         THROW 50266, N'Numéro de commande non réservé à FR18.', 1;
>     IF @Email IS NULL OR @Reference IS NULL OR @Quantite IS NULL
>        OR @Prix IS NULL OR @Quantite <= 0 OR @Prix < 0
>         THROW 50267, N'Paramètres de commande invalides.', 1;
>     BEGIN TRY
>         BEGIN TRANSACTION;
>         IF NOT EXISTS (SELECT 1 FROM dbo.Client WHERE Email = @Email)
>             THROW 50268, N'Client introuvable.', 1;
>         IF NOT EXISTS (SELECT 1 FROM dbo.Produit WHERE Reference = @Reference)
>             THROW 50269, N'Produit introuvable.', 1;
>         IF EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
>             THROW 50270, N'Numéro déjà utilisé.', 1;
>         INSERT INTO dbo.Commande(NumeroCommande, ClientID, DateCommande, Statut)
>         SELECT @Numero, ClientID, CONVERT(date, '20260220', 112), N'Brouillon'
>         FROM dbo.Client WHERE Email = @Email;
>         IF @@ROWCOUNT <> 1 THROW 50271, N'Insertion de commande incomplète.', 1;
>         INSERT INTO dbo.LigneCommande(CommandeID, ProduitID, Quantite, PrixUnitaire)
>         SELECT co.CommandeID, p.ProduitID, @Quantite, @Prix
>         FROM dbo.Commande AS co
>         CROSS JOIN dbo.Produit AS p
>         WHERE co.NumeroCommande = @Numero AND p.Reference = @Reference;
>         IF @@ROWCOUNT <> 1 THROW 50272, N'Ligne de commande introuvable.', 1;
>         COMMIT TRANSACTION;
>     END TRY
>     BEGIN CATCH
>         IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
>         THROW;
>     END CATCH;
> END;
> GO
> ```
> **Explication :** Le corrigé expose la procédure **complète**, avec les deux INSERT et leurs contrôles ; le script 60 fournit également un test d’échec exécutable. Le préfixe de commande protège les historiques, le CATCH annule la transaction et transmet la cause au client.
>
> **Fichier exécutable :** `60 - Fil rouge commande atomique robuste.sql` contient la solution complète, les délimitations `GO` nécessaires et les tests. La démonstration a été conçue pour la base de laboratoire, mais n'a pas été exécutée ici sur SQL Server 2025.

**Livrables :** script SQL, captures ou relevés de résultats des tests et une courte note expliquant ce qui échouerait si le traitement était mal paramétré.

- [ ] **Jalon 18 validé** : contrat, cas limites, tests et absence d'effet non souhaité vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]
