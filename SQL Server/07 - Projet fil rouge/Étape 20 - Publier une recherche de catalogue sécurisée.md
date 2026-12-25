---
title: "Étape 20 — Publier une recherche de catalogue sécurisée"
type: jalon
parcours: sql-server-lbd
partie: 4
ordre: 20
prerequis: 28
obligatoire: true
tags: [sql-server, fil-rouge, t-sql]
---

# Étape 20 — Publier une recherche de catalogue sécurisée

> [!info] Fil rouge, obligatoire
> [[Chapitre 28 - Construire du SQL dynamique sécurisé|Chapitre 28]] · [[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** le service commercial veut filtrer les seuls produits actifs et choisir une colonne de tri, sans qu’un nom arbitraire puisse modifier le SQL exécuté.

**Environnement :** `LBD_GestionCommerciale`, préparé par les scripts `31` à `33`. `AdventureWorks2025` reste une base de consultation **en lecture seule**. Ce jalon utilise uniquement les notions déjà introduites jusqu'au chapitre 28.

## Contrat à respecter

1. Créer `dbo.usp_LBD_FR20_Catalogue` en **lecture seule** avec statut actif (`bit`), seuil décimal, colonne et direction du tri.
2. Refuser les seuils négatifs et paramètres `NULL` non prévus.
3. Liste blanche sur `Reference`, `Libelle` et `PrixCatalogue` ; direction limitée à `ASC` ou `DESC`.
4. Protéger l’identifiant validé avec `QUOTENAME`; transmettre le statut et le seuil séparément à `sp_executesql`.
5. Ajouter `Reference` comme départage en cas d’égalité pour une sortie stable.

## Vérifications obligatoires

| Test | Vérification |
|---|---|
| `@Minimum = 20`, tri prix DESC | Articles actifs répondant au seuil, prix décroissants |
| Colonne inconnue | Erreur 50292, aucune exécution de requête libre |
| Sens non autorisé | Erreur 50293 |
| `@Minimum = -1` | Erreur 50291 |
| Réexécution | Aucun produit ni commande modifié |

> [!question]- Travail autonome — Jalon 20
> Écris la solution dans un fichier `Jalon20.sql`. Exécute chaque test, conserve les résultats et justifie les cas limites. Ne lis le corrigé qu'après avoir essayé.

> [!tip]- Indice
> Relis la section centrale du chapitre 28, puis vérifie d'abord le contrat des paramètres et les effets sur les données avant de programmer.

> [!success]- Corrigé expliqué — Jalon 20
> ```sql
> CREATE OR ALTER PROCEDURE dbo.usp_LBD_FR20_Catalogue
>     @Actifs bit = 1, @Minimum decimal(10,2) = 0,
>     @Tri sysname = N'Reference', @Sens nvarchar(4) = N'ASC'
> AS
> BEGIN
>     SET NOCOUNT ON;
>     IF @Actifs IS NULL OR @Minimum IS NULL OR @Minimum < 0
>         THROW 50291, N'Filtres invalides.', 1;
>     IF @Tri IS NULL OR @Tri NOT IN (N'Reference',N'Libelle',N'PrixCatalogue')
>         THROW 50292, N'Tri interdit.', 1;
>     IF @Sens IS NULL OR @Sens NOT IN (N'ASC',N'DESC')
>         THROW 50293, N'Sens interdit.', 1;
>     DECLARE @Sql nvarchar(max)=N'SELECT Reference,Libelle,PrixCatalogue,Actif
>       FROM dbo.Produit WHERE Actif=@PActifs AND PrixCatalogue>=@PMin ORDER BY '
>       +QUOTENAME(@Tri)+N' '+@Sens+N', Reference;';
>     EXEC sys.sp_executesql @stmt=@Sql,
>         @params=N'@PActifs bit,@PMin decimal(10,2)',
>         @PActifs=@Actifs,@PMin=@Minimum;
> END;
> ```
>
> **Explication :** Les valeurs du filtre ne sont **jamais** concaténées. Seuls l’identifiant appartenant à la liste blanche et un mot clé de tri validé apparaissent dans le texte construit. Le script 65 permet de tester le contrat en entier.
>
> **Fichier exécutable :** `65 - Fil rouge recherche de catalogue sure.sql` contient la solution complète, les délimitations `GO` nécessaires et les tests. La démonstration a été conçue pour la base de laboratoire, mais n'a pas été exécutée ici sur SQL Server 2025.

**Livrables :** script SQL, captures ou relevés de résultats des tests et une courte note expliquant ce qui échouerait si le traitement était mal paramétré.

- [ ] **Jalon 20 validé** : contrat, cas limites, tests et absence d'effet non souhaité vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]
