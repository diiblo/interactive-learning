---
title: "Chapitre 28 — Construire du SQL dynamique sécurisé"
type: chapitre
parcours: sql-server-lbd
partie: 4
ordre: 28
obligatoire: true
tags: [sql-server, t-sql, programmation, sql-dynamique]
---

# Chapitre 28 — Construire du SQL dynamique sécurisé

> [!info] Navigation
> [[Chapitre 27 - Comprendre et tester les triggers DML|← Chapitre 27]] · [[00 - Sommaire de la programmation T-SQL|Sommaire partie 4]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 29 - Travailler avec des tables temporaires et des variables table|Chapitre 29 →]]

**Mission métier :** la direction veut un catalogue qui peut être trié par référence, nom ou prix. Nous allons construire un rapport paramétrable sans permettre à une entrée extérieure de changer le sens de la requête SQL.

**Prérequis :** chapitres 03 (tri), 04 (WHERE), 22 (variables), 23 (IF), 24 (procédures), 26 (THROW). Aucun exercice n’exige l'utilisation de triggers ou d'accès réseau.

**Objectifs :** comprendre les risques d'injection SQL, séparer valeurs et syntaxe, utiliser `sp_executesql`, valider les identifiants avec une liste blanche et `QUOTENAME`, puis tester les entrées invalides.

## 1. Pourquoi du SQL dynamique ?

Jusqu'ici, la plupart des requêtes étaient écrites en entier avant leur exécution. Or, une interface de reporting peut laisser l'utilisateur choisir **la colonne de tri** ou **le sens du classement**. Un paramètre `@PrixMinimum` est une **valeur de données** ; un nom de colonne dans `ORDER BY` est un **identifiant SQL**. Les deux ne se traitent pas de la même manière.

Le SQL dynamique construit le texte d'une instruction, puis le confie au moteur avec `sp_executesql` ou `EXEC`. Le danger principal est **l'injection SQL** : si l'on colle directement une entrée non fiable à ce texte, elle peut modifier la requête au lieu de rester une simple valeur.

> [!warning] Laboratoire et sécurité
> Les scripts **64 à 67** utilisent `LBD_GestionCommerciale` et, pour les laboratoires, ne lisent que `dbo.Produit`. Ils installent éventuellement des procédures `dbo.usp_LBD_C28_...`, `dbo.usp_LBD_FR20_...` et `dbo.usp_LBD_P09_...`. Ils ne modifient pas les données de catalogue, et **ne doivent jamais être exécutés dans AdventureWorks2025**. Les exemples d'injection dangereux seront expliqués comme anti-modèles, sans fournir un script destructeur à exécuter.

## 2. Première règle : une valeur reste un paramètre

```sql
USE [LBD_GestionCommerciale];
GO
DECLARE @Sql nvarchar(max) = N'
    SELECT Reference, Libelle, PrixCatalogue
    FROM dbo.Produit
    WHERE PrixCatalogue >= @Minimum
    ORDER BY Reference;';
DECLARE @Minimum decimal(10,2) = 20.00;
EXEC sys.sp_executesql
    @stmt = @Sql,
    @params = N'@Minimum decimal(10,2)',
    @Minimum = @Minimum;
```

La requête texte contient le marqueur `@Minimum`, **pas le nombre collé dans la chaîne**. Dans `@params`, nous déclarons le nom et le type de ce paramètre pour la requête dynamique. Dans l'appel, la valeur est transmise séparément. Le moteur peut la traiter comme une valeur ; elle ne peut pas devenir à elle seule une nouvelle instruction SQL.

`sp_executesql` est exécuté dans **son propre lot dynamique** : une variable déclarée dans le lot appelant n'est pas automatiquement visible par son nom dans le texte de la requête. Il faut la passer explicitement via `@params` et les valeurs d'appel. En revanche, les tables de la base active sont accessibles avec leurs droits habituels.

## 3. Anti-modèle : concaténer les valeurs non fiables

Voici une forme à **ne pas reproduire** avec une saisie utilisateur :

```sql
-- Anti-modèle documentaire : ne pas l'utiliser dans l'application.
DECLARE @Entree nvarchar(30) = N'CLAV-001';
DECLARE @Sql nvarchar(max) =
    N'SELECT Reference FROM dbo.Produit WHERE Reference = N''' + @Entree + N'''';
-- Ne pas exécuter cette construction avec une valeur extérieure.
```

Le problème n'est pas uniquement le caractère apostrophe : c'est la **confusion entre une donnée et la syntaxe de la requête**. Doubler des apostrophes manuellement reste fragile et ne remplace pas une paramétrisation correcte. Dans les travaux pratiques, nous écrirons `WHERE Reference = @Reference`, puis passerons `@Reference` à `sp_executesql`.

## 4. Les identifiants ne sont pas des valeurs

Ce code n'est pas valable pour sélectionner dynamiquement une colonne :

```sql
-- Ceci ne signifie PAS « trier selon le nom de colonne contenu dans @Colonne ».
SELECT Reference, Libelle
FROM dbo.Produit
ORDER BY @Colonne;
```

La liste des colonnes autorisées doit être **fermée** et contrôlée. Après validation, `QUOTENAME` protège la représentation de l'identifiant dans l'instruction construite :

```sql
DECLARE @Colonne sysname = N'PrixCatalogue';
DECLARE @Sens nvarchar(4) = N'DESC';
IF @Colonne NOT IN (N'Reference', N'Libelle', N'PrixCatalogue')
    THROW 50280, N'Colonne de tri non autorisée.', 1;
IF @Sens NOT IN (N'ASC', N'DESC')
    THROW 50281, N'Sens de tri non autorisé.', 1;
DECLARE @Sql nvarchar(max) = N'SELECT Reference, Libelle, PrixCatalogue
    FROM dbo.Produit ORDER BY ' + QUOTENAME(@Colonne) + N' ' + @Sens + N', Reference;';
EXEC sys.sp_executesql @stmt = @Sql;
```

**Pourquoi deux protections ?** La liste blanche décide **quelles colonnes sont métier**. `QUOTENAME` s'occupe des délimiteurs d'un identifiant. `QUOTENAME` tout seul ne rend **pas autorisée** une colonne sensible ou imprévue. Et `@Sens` est validé séparément, puisqu'il est un mot clé à deux valeurs possibles (`ASC`/`DESC`).

**Important :** `sysname` est limité à 128 caractères ; `QUOTENAME` renvoie `NULL` si l'identifiant fourni dépasse sa limite. Ici, l'appartenance à une liste finie permet d'éviter ce cas.

## 5. Construire une procédure de recherche sûre

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C28_CatalogueTrie
    @Minimum decimal(10,2) = 0,
    @Colonne sysname = N'Reference',
    @Sens nvarchar(4) = N'ASC'
AS
BEGIN
    SET NOCOUNT ON;
    IF @Minimum IS NULL OR @Minimum < 0
        THROW 50282, N'Prix minimum invalide.', 1;
    IF @Colonne IS NULL OR @Colonne NOT IN (N'Reference', N'Libelle', N'PrixCatalogue')
        THROW 50283, N'Colonne inconnue.', 1;
    IF @Sens IS NULL OR @Sens NOT IN (N'ASC', N'DESC')
        THROW 50284, N'Sens inconnu.', 1;
    DECLARE @Sql nvarchar(max) =
        N'SELECT Reference, Libelle, PrixCatalogue FROM dbo.Produit
          WHERE PrixCatalogue >= @Valeur ORDER BY '
          + QUOTENAME(@Colonne) + N' ' + @Sens + N', Reference ASC;';
    EXEC sys.sp_executesql @stmt = @Sql,
        @params = N'@Valeur decimal(10,2)',
        @Valeur = @Minimum;
END;
GO
EXEC dbo.usp_LBD_C28_CatalogueTrie @Minimum = 20,
    @Colonne = N'PrixCatalogue', @Sens = N'DESC';
```

On **ne concatène jamais** la valeur du seuil. Seules la colonne autorisée et la direction autorisée sont insérées dans le texte, après validation ; la valeur reste paramétrée. Le deuxième tri `Reference ASC` sert de **départage déterministe** lorsqu'il existe des prix identiques.

## 6. Les erreurs doivent être testées, pas exploitées

Un bon test de sécurité essaie aussi les **entrées invalides** : nom de colonne inexistant, sens `DESCENDING`, seuil négatif, `NULL` à la place de la colonne. La procédure doit refuser proprement ces entrées avec un message identifiable. Le script **66** fournit des tests négatifs qui attrapent les erreurs attendues par `TRY...CATCH` ; aucun texte fourni n'exécute une suppression de table.

L'usage de `sp_executesql` **ne rend pas magique** une requête à laquelle on aurait concaténé par ailleurs du texte non fiable. Il faut examiner chaque segment du SQL fabriqué, limiter les droits de la connexion et réduire les possibilités offertes aux paramètres.

## 7. Quand éviter le SQL dynamique

Un SQL fixe plus un `WHERE` paramétré est souvent préférable à une chaîne dynamique. Le SQL dynamique est justifié lorsque la **structure même de la requête** doit changer sous contrôle (par exemple le choix d'une colonne de tri parmi trois). Avant de l'utiliser, demande-toi si un `CASE` explicite, plusieurs requêtes fixes ou une vue répondent plus simplement au besoin.

**Source technique :** [Injection SQL et protections — Microsoft Learn](https://learn.microsoft.com/fr-fr/sql/relational-databases/security/sql-injection?view=sql-server-ver17).

## Ateliers d’application

### Atelier 1 — Passer un seuil comme paramètre

> [!question]- Atelier 1 — Passer un seuil comme paramètre
> Affiche les produits dont le prix catalogue vaut au moins 20, avec sp_executesql.

**Résultat attendu :** Chaque ligne répond à PrixCatalogue >= 20 ; aucune écriture.

> [!tip]- Indice pour l'atelier 1
> Ne concatène pas le nombre 20 à la chaîne.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> DECLARE @Texte nvarchar(max) = N'SELECT Reference, PrixCatalogue FROM dbo.Produit WHERE PrixCatalogue >= @Seuil ORDER BY Reference;';
> EXEC sys.sp_executesql @Texte, N'@Seuil decimal(10,2)', @Seuil = 20.00;
> ```
>
> **Pourquoi :** @Seuil garde son statut de valeur décimale ; les produits affichés ont un prix au moins égal à 20.

### Atelier 2 — Passer une référence contenant du texte

> [!question]- Atelier 2 — Passer une référence contenant du texte
> Cherche CLAV-001 avec un paramètre typé nvarchar(30), sans concaténer la référence dans la requête.

**Résultat attendu :** Une ligne CLAV-001 (base initiale).

> [!tip]- Indice pour l'atelier 2
> Les chaînes Unicode utilisent le préfixe N.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> DECLARE @Texte nvarchar(max) = N'SELECT Reference, Libelle FROM dbo.Produit WHERE Reference = @Ref;';
> EXEC sys.sp_executesql @Texte, N'@Ref nvarchar(30)', @Ref = N'CLAV-001';
> ```
>
> **Pourquoi :** La référence est une donnée, jamais un fragment SQL. La requête retourne le produit si la base de laboratoire est initialisée.

### Atelier 3 — Valider une colonne autorisée

> [!question]- Atelier 3 — Valider une colonne autorisée
> Trie par Libelle après validation stricte de la liste des colonnes autorisées.

**Résultat attendu :** Un tableau trié par Libelle, avec Reference pour départager.

> [!tip]- Indice pour l'atelier 3
> La liste blanche décide et QUOTENAME protège la syntaxe.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> DECLARE @Col sysname = N'Libelle';
> IF @Col IS NULL OR @Col NOT IN (N'Reference', N'Libelle', N'PrixCatalogue')
>     THROW 50285, N'Tri interdit', 1;
> DECLARE @Texte nvarchar(max) = N'SELECT Reference, Libelle FROM dbo.Produit ORDER BY '+QUOTENAME(@Col)+N', Reference;';
> EXEC sys.sp_executesql @Texte;
> ```
>
> **Pourquoi :** Le tri ne peut porter que sur l’une des trois colonnes métier ; les autres entrées seront rejetées.

### Atelier 4 — Valider ASC/DESC

> [!question]- Atelier 4 — Valider ASC/DESC
> Construis un tri descendant du prix avec une valeur de direction préalablement validée.

**Résultat attendu :** Catalogue trié du prix le plus élevé au plus faible.

> [!tip]- Indice pour l'atelier 4
> Une direction ne se remplace pas par un paramètre de valeur ; contrôle ses deux choix.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> DECLARE @Col sysname = N'PrixCatalogue', @Sens nvarchar(4) = N'DESC';
> IF @Sens IS NULL OR @Sens NOT IN (N'ASC', N'DESC') THROW 50286, N'Sens invalide', 1;
> DECLARE @Texte nvarchar(max) = N'SELECT Reference, PrixCatalogue FROM dbo.Produit ORDER BY '+QUOTENAME(@Col)+N' '+@Sens+N', Reference;';
> EXEC sys.sp_executesql @Texte;
> ```
>
> **Pourquoi :** @Sens n’est inséré dans le texte qu’après validation ; aucune chaîne libre n’est autorisée.

### Atelier 5 — Refuser une colonne imprévue

> [!question]- Atelier 5 — Refuser une colonne imprévue
> Écris un test négatif qui envoie une colonne non autorisée à la procédure du script 64 et récupère son code d’erreur.

**Résultat attendu :** Une erreur métier 50283 et aucune donnée modifiée.

> [!tip]- Indice pour l'atelier 5
> La procédure vérifie la liste blanche avant d’exécuter la requête.

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> BEGIN TRY
>     EXEC dbo.usp_LBD_C28_CatalogueTrie @Colonne = N'ClientID';
> END TRY
> BEGIN CATCH
>     SELECT ERROR_NUMBER() AS Code, ERROR_MESSAGE() AS Message;
> END CATCH;
> ```
>
> **Pourquoi :** Une colonne étrangère au contrat métier doit échouer ; attraper l’erreur sert uniquement à prouver que le garde-fou existe.

### Atelier 6 — Refuser un seuil négatif

> [!question]- Atelier 6 — Refuser un seuil négatif
> Essaie un prix minimum de -1 dans le catalogue paramétrable, sans laisser l’erreur interrompre tout ton atelier.

**Résultat attendu :** Code 50282 sans consultation exécutée.

> [!tip]- Indice pour l'atelier 6
> La validation du prix précède la construction de la chaîne.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> BEGIN TRY
>     EXEC dbo.usp_LBD_C28_CatalogueTrie @Minimum = -1;
> END TRY
> BEGIN CATCH
>     SELECT ERROR_NUMBER() AS Code;
> END CATCH;
> ```
>
> **Pourquoi :** Le rejet doit être indépendant de la syntaxe de la requête ; le code signale un appel invalide.

### Atelier 7 — Combiner prix et tri

> [!question]- Atelier 7 — Combiner prix et tri
> Utilise la procédure pour les articles à 19,50 minimum, ordonnés par référence croissante.

**Résultat attendu :** Toutes les lignes vérifient le seuil, ordre des références croissant.

> [!tip]- Indice pour l'atelier 7
> Le montant reste un paramètre et la colonne appartient à la liste autorisée.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> EXEC dbo.usp_LBD_C28_CatalogueTrie
>     @Minimum = 19.50, @Colonne = N'Reference', @Sens = N'ASC';
> ```
>
> **Pourquoi :** L’appel démontre un contrat métier : filtrage par valeur et structure de tri choisie de manière contrôlée.

### Atelier 8 — Comparer SQL fixe et dynamique

> [!question]- Atelier 8 — Comparer SQL fixe et dynamique
> Écris le SQL fixe équivalent au filtrage précédent, et justifie quand conserver cette forme.

**Résultat attendu :** Même population et ordre que l’atelier 7 sur une base inchangée.

> [!tip]- Indice pour l'atelier 8
> Aucun nom de colonne variable : pas besoin de chaîne dynamique.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> SELECT Reference, Libelle, PrixCatalogue
> FROM dbo.Produit
> WHERE PrixCatalogue >= 19.50
> ORDER BY Reference ASC;
> ```
>
> **Pourquoi :** La requête fixe est plus lisible et moins sensible aux erreurs ; le dynamique n’est justifié que par un besoin réel de structure variable.

## Fil rouge et bilan de la partie 4

Termine avec [[Étape 20 - Publier une recherche de catalogue sécurisée|le jalon 20]], puis [[Projet 09 - Construire une recherche commerciale securisee|le projet 09 facultatif]]. Le jalon publie un rapport de catalogue contrôlé ; le projet ajoute une recherche par référence et un jeu de tests documentés. Les scripts **65** et **67** donnent les implémentations de référence.

**Bilan des chapitres 22 à 28 :** tu sais déclarer des variables, contrôler un traitement, construire des procédures et des fonctions, fiabiliser les erreurs, comprendre les triggers et paramétrer du SQL dynamique. Ce ne sont pas des substituts aux contraintes d'intégrité ni à la gestion des permissions : les pratiques professionnelles sont abordées dans [[00 - Sommaire des pratiques professionnelles|la partie 5]].

- [ ] **Chapitre 28 validé** : leçons comprises, ateliers exécutés dans le laboratoire et cas limites vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire de partie]] · [[01 - Tableau de bord|Progression]]
