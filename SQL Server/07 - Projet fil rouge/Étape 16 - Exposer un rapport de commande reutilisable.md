---
title: "Étape 16 — Exposer un rapport de commande réutilisable"
type: jalon
parcours: sql-server-lbd
partie: 4
ordre: 16
prerequis: 24
obligatoire: true
tags: [sql-server, fil-rouge, procedure, output]
---

# Étape 16 — Exposer un rapport de commande réutilisable

> [!info] Navigation
> [[Chapitre 24 - Créer et exécuter des procédures stockées|Prérequis 24]] · [[Étape 15 - Valider le statut d une commande|Jalon précédent]] · [[01 - Tableau de bord|Progression]]

**Contexte :** le rapport de commandes développé aux jalons 14 et 15 doit maintenant pouvoir être appelé depuis SSMS (et plus tard une application), sans recopier sa requête SQL. Tu dois fournir une **procédure stockée en lecture seule** et un petit protocole d'appel documenté.

## Contrat de la procédure

Nom : `dbo.usp_LBD_FR16_DetailCommande`. Elle accepte `@Numero nvarchar(30)` en entrée et `@NombreReferences int OUTPUT` en sortie. Elle renvoie un jeu de résultats avec `NumeroCommande`, `Reference`, `Quantite`, `PrixUnitaire` et `TotalLigne`. Elle retourne **0** si le numéro existe, **1** s'il est absent. Le nombre de références ne doit pas rester indéfini entre deux appels.

| Numéro | Code de retour | Références en sortie | Lignes affichées |
|---|---:|---:|---|
| `COM-001` | 0 | 2 | Clavier et souris, totaux 79,80 et 19,50 |
| `COM-002` | 0 | 1 | Écran, total 149,00 |
| `COM-INCONNUE-16` | 1 | 0 | Aucune |

Les chiffres se rapportent au laboratoire initial fourni. L'appel ne doit ni créer une commande ni modifier son statut.

## Travail demandé

1. Placer `USE [LBD_GestionCommerciale]; GO` **avant** la définition.
2. Écrire `CREATE OR ALTER PROCEDURE` avec un paramètre d'entrée et un paramètre `OUTPUT`.
3. Initialiser `@NombreReferences` à zéro pour éviter le recyclage d'une valeur d'appel précédent.
4. Si la commande n'existe pas, retourner le code 1 sans renvoyer un faux tableau de détails.
5. Sinon, calculer `COUNT(l.ProduitID)` et afficher les détails joints à `dbo.Produit`.
6. Après `GO`, écrire trois appels et capturer pour chacun le `RETURN` et la variable `OUTPUT`.
7. Vérifier que `COM-001` et `COM-002` n'ont pas été modifiées.

> [!tip]- Indices
> **1.** `@NombreReferences int OUTPUT` doit aussi figurer dans l'appel avec `OUTPUT`.
>
> **2.** Une clé métier unique permet de filtrer sans supposer `CommandeID`.
>
> **3.** `EXEC @Code = dbo.usp_LBD_FR16_DetailCommande ...` récupère le `RETURN` entier.

> [!success]- Corrigé expliqué et fichier autonome
> ```sql
> USE [LBD_GestionCommerciale];
> GO
> CREATE OR ALTER PROCEDURE dbo.usp_LBD_FR16_DetailCommande
>     @Numero nvarchar(30),
>     @NombreReferences int OUTPUT
> AS
> BEGIN
>     SET NOCOUNT ON;
>     SET @NombreReferences = 0;
>     IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
>         RETURN 1;
>     SELECT @NombreReferences = COUNT(l.ProduitID)
>     FROM dbo.Commande AS co
>     LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
>     WHERE co.NumeroCommande = @Numero;
>     SELECT co.NumeroCommande, p.Reference, l.Quantite,
>            l.PrixUnitaire, l.Quantite * l.PrixUnitaire AS TotalLigne
>     FROM dbo.Commande AS co
>     INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
>     INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
>     WHERE co.NumeroCommande = @Numero
>     ORDER BY p.Reference;
>     RETURN 0;
> END;
> GO
> DECLARE @Code int, @Nombre int;
> EXEC @Code = dbo.usp_LBD_FR16_DetailCommande
>     @Numero = N'COM-001', @NombreReferences = @Nombre OUTPUT;
> SELECT @Code AS Code, @Nombre AS NombreReferences;
> GO
> ```
>
> La première branche sépare la commande inconnue d'une commande connue avec zéro ligne ; `@NombreReferences` est initialisé avant de tester les branches. Les prix affichés sont les prix historiques des lignes. L'exécution complète des trois tests est dans `53 - Fil rouge procedure detail commandes.sql`, qui crée ou met à jour **uniquement cette procédure**.

**Livrables :** `Jalon16_Procedure.sql`, `Jalon16_Tests.md`, trois relevés de sortie et une explication de la différence entre un jeu de lignes, `OUTPUT` et `RETURN`.

- [ ] **Jalon 16 validé** : procédure installée, trois appels vérifiés, aucune donnée métier écrite. #suivi-sql-server-lbd

[[Projet 08 - Publier un rapport commercial parametre|Projet facultatif 08]] · [[01 - Tableau de bord|Progression]]
