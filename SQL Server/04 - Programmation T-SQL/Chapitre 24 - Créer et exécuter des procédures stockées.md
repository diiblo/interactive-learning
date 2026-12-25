---
title: "Chapitre 24 — Créer et exécuter des procédures stockées"
type: chapitre
parcours: sql-server-lbd
partie: 4
ordre: 24
obligatoire: true
tags: [sql-server, t-sql, programmation, procedures]
---

# Chapitre 24 — Créer et exécuter des procédures stockées

> [!info] Navigation
> [[Chapitre 23 - Contrôler les traitements avec IF et WHILE|← Chapitre 23]] · [[00 - Sommaire de la programmation T-SQL|Sommaire de la partie 4]] · [[01 - Tableau de bord|Progression]]

**Mission métier :** l'équipe de gestion commerciale demande chaque semaine la liste des produits actifs, le total d'une commande et le nombre de lignes qui la composent. Au lieu de recopier et de modifier un long SQL dans chaque dossier, nous allons créer une **procédure stockée**, définie une fois dans la base et exécutée avec des paramètres explicites.

**Prérequis :** chapitres 22 (variables et `GO`), 23 (`IF`, `EXISTS`, `RETURN` sera introduit ici), 08 (agrégats), 09 (jointures), 17 (schémas, droits sur sa base de laboratoire), 21 (transactions). Le chapitre 26 étudiera en profondeur la gestion d'erreurs. **Aucun exercice de cette leçon n'exige du SQL dynamique ni un trigger.**

**Objectifs :** créer et modifier une procédure avec `CREATE OR ALTER PROCEDURE`, comprendre son lot de définition, l'exécuter avec `EXEC`, distinguer paramètre d'entrée et paramètre de sortie, utiliser un code de retour entier, éviter les confusions avec les jeux de résultats, puis réaliser une recette reproductible.

> [!warning] Effet durable sur le schéma
> Les scripts `52`, `53` et `54` **créent ou remplacent uniquement des procédures** préfixées `dbo.usp_LBD_...` dans `LBD_GestionCommerciale`. Ils ne modifient pas les données et ne touchent jamais `AdventureWorks2025`. `CREATE OR ALTER` remplace cependant le corps d'une procédure déjà présente portant le même nom : n'utilise pas ces noms pour tes propres développements à conserver.

## 1. Qu'est-ce qu'une procédure stockée ?

Une procédure stockée est un **programme T-SQL nommé**, enregistré parmi les objets d'une base. Tu écris son corps une fois puis tu l'appelles avec `EXEC`. Elle peut effectuer une lecture, contrôler les paramètres, exécuter plusieurs instructions et, dans d'autres contextes, modifier des données.

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_ProduitsActifs
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Reference, Libelle, PrixCatalogue
    FROM dbo.Produit
    WHERE Actif = 1
    ORDER BY Reference;
END;
GO
EXEC dbo.usp_LBD_C24_ProduitsActifs;
GO
```

Lis cet exemple par étapes :

1. `USE` sélectionne la base de travail et `GO` termine ce premier lot dans SSMS.
2. `CREATE OR ALTER PROCEDURE ... AS` définit ou met à jour le programme nommé.
3. `BEGIN...END` contient son corps. Ici, le corps n'effectue **qu'un `SELECT`**.
4. `SET NOCOUNT ON` évite les messages intermédiaires de comptage des lignes affectées ; cela n'empêche **pas** le `SELECT` de renvoyer ses lignes.
5. Un second `GO` clôt la définition, puis `EXEC` exécute la procédure dans un nouveau lot.

**Pourquoi un `GO` avant et après ?** Dans SQL Server, `CREATE PROCEDURE` ou `CREATE OR ALTER PROCEDURE` doit commencer son propre lot de définition. N'ajoute pas `DECLARE` ou un `SELECT` du chapitre précédent juste avant cette définition dans le même lot. `GO` est ici traité par SSMS ; il n'est pas envoyé au serveur comme mot clé T-SQL.

Le nom `dbo.usp_LBD_C24_ProduitsActifs` comporte un **schéma** (`dbo`) et un nom d'objet. La procédure est stockée dans la base, pas dans une variable locale : elle sera encore là lors de ta prochaine session SSMS, tant que tu ne la modifies pas ou ne la supprimes pas.

## 2. Paramètres d'entrée et valeurs par défaut

Un paramètre permet de **changer la question sans modifier le corps de la procédure**.

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_ProduitParReference
    @Reference nvarchar(30) = N'CLAV-001'
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Reference, Libelle, PrixCatalogue
    FROM dbo.Produit
    WHERE Reference = @Reference;
END;
GO
EXEC dbo.usp_LBD_C24_ProduitParReference; -- valeur par défaut
EXEC dbo.usp_LBD_C24_ProduitParReference @Reference = N'SOUR-002';
GO
```

À l'appel, `@Reference` joue le rôle d'une variable locale fournie à la procédure. Si le paramètre a une valeur par défaut, le client peut l'omettre ; sinon, il doit le renseigner. Avec les données initiales du laboratoire, le premier appel affiche le clavier (39,90) et le second la souris (19,50).

Privilégie les appels nommés quand plusieurs paramètres sont possibles. La forme `EXEC dbo.MaProc @Seuil = 20.00, @Actifs = 1` évite de mélanger les valeurs si l'ordre des paramètres évolue. Les paramètres ne permettent pas d'injecter directement un nom de table ou une instruction SQL : ils servent ici à des **valeurs de données**.

## 3. Trois façons différentes de récupérer un résultat

Il faut distinguer les **lignes**, la **valeur de sortie** et le **code de retour**.

| Mécanisme | Ce qu'il renvoie | Usage courant |
|---|---|---|
| `SELECT` dans la procédure | Un jeu de lignes et colonnes | Tableau à afficher, détails à exporter |
| Paramètre `OUTPUT` | Une valeur associée à une variable de l'appelant | Total, quantité, date calculée |
| `RETURN` | Un **entier** utilisé comme code de statut | 0 pour succès, autre code documenté pour un cas métier |

### Exemple `OUTPUT` : compter des produits

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_CompterActifs
    @Nombre int OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT @Nombre = COUNT(*)
    FROM dbo.Produit
    WHERE Actif = 1;
END;
GO
DECLARE @Resultat int;
EXEC dbo.usp_LBD_C24_CompterActifs @Nombre = @Resultat OUTPUT;
SELECT @Resultat AS NombreActifs;
GO
```

Le `OUTPUT` apparaît **deux fois** : dans la déclaration de la procédure (direction de la donnée) et à l'appel (copie du résultat dans la variable). Oublier `OUTPUT` à l'appel signifie que l'appelant ne récupérera pas la valeur attendue. Sur le jeu initial, il y a trois produits actifs, mais si tu as désactivé volontairement un produit, le comptage changera : c'est le comportement normal d'un rapport de données vivantes.

### Exemple `RETURN` : statut d'existence

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_ReferenceExiste
    @Reference nvarchar(30)
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM dbo.Produit WHERE Reference = @Reference)
        RETURN 0;
    RETURN 1;
END;
GO
DECLARE @Code int;
EXEC @Code = dbo.usp_LBD_C24_ReferenceExiste @Reference = N'CLAV-001';
SELECT @Code AS CodeRetour; -- 0
EXEC @Code = dbo.usp_LBD_C24_ReferenceExiste @Reference = N'ABSENTE-24';
SELECT @Code AS CodeRetour; -- 1
GO
```

L'instruction `RETURN 1` est **un code applicatif conventionnel**, pas une erreur automatiquement levée par SQL Server. Son sens doit être documenté ; elle ne retourne pas un texte ou un jeu de lignes. Les vraies erreurs d'exécution et `THROW` seront traités au chapitre 26.

## 4. Ajouter une validation métier

Une procédure peut contrôler ses paramètres avant d'effectuer un calcul. Exemple avec les prix minimum et maximum :

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_CatalogueBornes
    @Min decimal(10,2),
    @Max decimal(10,2)
AS
BEGIN
    SET NOCOUNT ON;
    IF @Min IS NULL OR @Max IS NULL OR @Min > @Max
    BEGIN
        SELECT N'Bornes invalides' AS Diagnostic;
        RETURN 2;
    END;
    SELECT Reference, PrixCatalogue
    FROM dbo.Produit
    WHERE PrixCatalogue BETWEEN @Min AND @Max
    ORDER BY PrixCatalogue, Reference;
    RETURN 0;
END;
GO
DECLARE @Code int;
EXEC @Code = dbo.usp_LBD_C24_CatalogueBornes @Min = 20.00, @Max = 150.00;
SELECT @Code AS CodeRetour;
GO
```

Pourquoi vérifier explicitement `IS NULL` ? Une comparaison `@Min > @Max` impliquant une valeur `NULL` produit un état inconnu et pourrait laisser passer l'entrée si nous ne la contrôlions pas. Le contrôle avant la lecture rend le contrat plus clair. La procédure renvoie ici une ligne de diagnostic en cas d'entrée invalide ; dans une API professionnelle, il faudra définir un contrat de sortie stable, éventuellement des codes d'erreur ou des exceptions adaptées.

## 5. Développer une procédure de total de commande

Pour donner à l'application un calcul unique du montant d'une commande, le code métier doit lire **les prix historiques des lignes**, pas les prix actuels du catalogue.

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_TotalCommande
    @Numero nvarchar(30),
    @Total decimal(12,2) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET @Total = NULL;
    IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
        RETURN 1;
    SET @Total = (
        SELECT COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0)
        FROM dbo.Commande AS co
        LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
        WHERE co.NumeroCommande = @Numero
    );
    RETURN 0;
END;
GO
DECLARE @Code int, @Montant decimal(12,2);
EXEC @Code = dbo.usp_LBD_C24_TotalCommande
    @Numero = N'COM-001', @Total = @Montant OUTPUT;
SELECT @Code AS CodeRetour, @Montant AS Montant;
GO
```

À la première exécution, sur un laboratoire conforme au jeu fourni, le résultat est un code 0 et un total 99,30. Pour un numéro absent, la procédure renvoie le code 1 et `@Total` reste `NULL`. Si une commande existe mais n'a aucune ligne, `COALESCE(...,0)` permet de renvoyer zéro. **Ces trois états ne doivent pas être confondus.**

Le `LEFT JOIN` conserve une commande sans lignes ; la présence de la commande est vérifiée **avant** l'agrégation. `SUM` sur une commande inexistante et `SUM` sur une commande vide renverraient tous deux `NULL` sans cette distinction.

## 6. Comment vérifier une procédure après un changement ?

Réalise toujours une petite **recette de contrat** :

1. **Cas nominal** : paramètre valide et résultat connu (`COM-001`, total 99,30 sur les données initiales).
2. **Cas absent** : numéro `COM-INCONNUE-24`, résultat contrôlé (code 1 et total `NULL`).
3. **Cas limite** : commande connue sans lignes, si tu disposes d'un jeu de test dédié, total zéro ; ne crée pas cette commande dans les tables historiques pour le simple plaisir du test.
4. **Relance** : la procédure `CREATE OR ALTER` garde le même nom et ne duplique pas l'objet ; les procédures de ce chapitre sont en lecture seule.
5. **Sécurité** : vérifie la base active et le nom de procédure. Modifier sa définition est une opération durable sur le **schéma** même si son corps ne modifie aucune ligne.

Le script `52` rassemble les modèles de procédures ; le script `53` développe la procédure du fil rouge ; le `54` propose un projet facultatif de rapport par dates. Les commandes sont séparées en lots et leurs paramètres sont explicités.

## 7. Ateliers progressifs
> [!question]- Atelier 24.1 — Créer une procédure sans paramètre
> **Mission.** Crée `dbo.usp_LBD_C24_AtelierActifs` qui affiche uniquement les produits actifs (référence et libellé), puis exécute-la.
>
> **Résultat et contrôles.** Dans le jeu initial : trois références. La procédure existe après la fermeture de la fenêtre SSMS.
>
> > [!tip]- Indice
> > `CREATE OR ALTER PROCEDURE` doit commencer un lot et le corps contient `SET NOCOUNT ON` et un `SELECT`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierActifs
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     SELECT Reference, Libelle
> >     FROM dbo.Produit
> >     WHERE Actif = 1
> >     ORDER BY Reference;
> > END;
> > GO
> > EXEC dbo.usp_LBD_C24_AtelierActifs;
> > GO
> > ```
> >
> > `CREATE OR ALTER` rend la définition réexécutable sans supprimer puis recréer manuellement l’objet. L’appel `EXEC` lance le `SELECT` et renvoie des lignes ; `SET NOCOUNT ON` évite seulement les messages de comptage.

> [!question]- Atelier 24.2 — Ajouter un paramètre de référence
> **Mission.** Crée `dbo.usp_LBD_C24_AtelierReference` avec `@Reference` en entrée. Teste une fois le clavier, puis la souris.
>
> **Résultat et contrôles.** Sur jeu de référence : les deux appels renvoient chacun une seule ligne et les prix 39,90 puis 19,50.
>
> > [!tip]- Indice
> > Écris le paramètre juste avant `AS`, puis utilise-le dans `WHERE`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierReference
> >     @Reference nvarchar(30)
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     SELECT Reference, PrixCatalogue
> >     FROM dbo.Produit
> >     WHERE Reference = @Reference;
> > END;
> > GO
> > EXEC dbo.usp_LBD_C24_AtelierReference @Reference = N'CLAV-001';
> > EXEC dbo.usp_LBD_C24_AtelierReference @Reference = N'SOUR-002';
> > GO
> > ```
> >
> > Le SQL du corps ne change pas entre les deux appels. La contrainte d’unicité du catalogue donne au maximum une ligne par référence. Une référence absente renverrait zéro ligne, sans erreur.

> [!question]- Atelier 24.3 — Utiliser un paramètre par défaut
> **Mission.** Crée `dbo.usp_LBD_C24_AtelierDefaut` avec la valeur de référence `CLAV-001` par défaut ; exécute sans puis avec une référence.
>
> **Résultat et contrôles.** Appel sans argument : clavier ; appel avec `ECR-003` : écran.
>
> > [!tip]- Indice
> > La valeur par défaut est écrite dans la signature : `@Reference nvarchar(30) = N'...'` (les apostrophes sont ordinaires dans le SQL).
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierDefaut
> >     @Reference nvarchar(30) = N'CLAV-001'
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     SELECT Reference, Libelle FROM dbo.Produit
> >     WHERE Reference = @Reference;
> > END;
> > GO
> > EXEC dbo.usp_LBD_C24_AtelierDefaut;
> > EXEC dbo.usp_LBD_C24_AtelierDefaut @Reference = N'ECR-003';
> > GO
> > ```
> >
> > Le paramètre omis prend une valeur définie par la procédure, pas une variable de session. La seconde exécution surcharge cette valeur sans altérer la définition.

> [!question]- Atelier 24.4 — Filtrer avec deux paramètres nommés
> **Mission.** Crée une procédure qui liste les produits entre un minimum et un maximum inclus ; teste 20,00 à 150,00.
>
> **Résultat et contrôles.** Sur jeu initial : clavier et écran, pas la souris ; tri par prix croissant.
>
> > [!tip]- Indice
> > Deux paramètres `decimal(10,2)` puis `BETWEEN @Min AND @Max`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierBornes
> >     @Min decimal(10,2), @Max decimal(10,2)
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     SELECT Reference, PrixCatalogue
> >     FROM dbo.Produit
> >     WHERE PrixCatalogue BETWEEN @Min AND @Max
> >     ORDER BY PrixCatalogue, Reference;
> > END;
> > GO
> > EXEC dbo.usp_LBD_C24_AtelierBornes @Min = 20.00, @Max = 150.00;
> > GO
> > ```
> >
> > Le filtre ne réécrit pas la requête pour chaque intervalle. Le résultat dépend des prix courants : pour le jeu fourni, 39,90 et 149,00 sont dans la borne ; 19,50 n’y est pas.

> [!question]- Atelier 24.5 — Récupérer un comptage par OUTPUT
> **Mission.** Crée `dbo.usp_LBD_C24_AtelierCompteur` qui écrit le nombre de clients actifs dans un paramètre `OUTPUT`, puis récupère-le à l’appel.
>
> **Résultat et contrôles.** Sur le jeu fourni : 3. Le `SELECT` final de l’appelant affiche la variable récupérée.
>
> > [!tip]- Indice
> > Déclare `@Nombre int OUTPUT` des deux côtés et calcule un `COUNT(*)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierCompteur
> >     @Nombre int OUTPUT
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     SELECT @Nombre = COUNT(*) FROM dbo.Client WHERE Actif = 1;
> > END;
> > GO
> > DECLARE @TotalClients int;
> > EXEC dbo.usp_LBD_C24_AtelierCompteur @Nombre = @TotalClients OUTPUT;
> > SELECT @TotalClients AS ClientsActifs;
> > GO
> > ```
> >
> > Sans `OUTPUT` à l’appel, la valeur ne serait pas copiée dans `@TotalClients`. La procédure retourne ici une valeur scalaire, et non une grille de clients.

> [!question]- Atelier 24.6 — Différencier un code de retour
> **Mission.** Crée `dbo.usp_LBD_C24_AtelierPresence` qui retourne le code 0 si une référence existe et 1 sinon. Teste un produit connu et une référence absente.
>
> **Résultat et contrôles.** Codes successifs 0 puis 1 ; ils ne représentent pas des nombres de lignes.
>
> > [!tip]- Indice
> > `EXEC @Code = dbo...` récupère le `RETURN` entier.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierPresence
> >     @Reference nvarchar(30)
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     IF EXISTS (SELECT 1 FROM dbo.Produit WHERE Reference = @Reference)
> >         RETURN 0;
> >     RETURN 1;
> > END;
> > GO
> > DECLARE @Code int;
> > EXEC @Code = dbo.usp_LBD_C24_AtelierPresence @Reference = N'CLAV-001';
> > SELECT @Code AS CodeConnu;
> > EXEC @Code = dbo.usp_LBD_C24_AtelierPresence @Reference = N'ABSENTE-24';
> > SELECT @Code AS CodeAbsent;
> > GO
> > ```
> >
> > `RETURN` arrête la procédure et fournit un entier. Le code 1 signifie « absent » selon notre convention locale ; il ne s’agit pas d’un message d’erreur SQL Server émis automatiquement.

> [!question]- Atelier 24.7 — Valider les bornes avant une lecture
> **Mission.** Crée une procédure avec deux bornes qui renvoie le code 2 si l’une est `NULL` ou si le minimum dépasse le maximum ; dans le cas valide, affiche les références correspondantes et renvoie 0.
>
> **Résultat et contrôles.** Appels 150,00 à 20,00 : code 2 ; 20,00 à 150,00 : code 0 et deux produits sur jeu initial.
>
> > [!tip]- Indice
> > Une première branche `IF @Min IS NULL OR @Max IS NULL OR @Min > @Max` doit empêcher la requête.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierBornesSure
> >     @Min decimal(10,2), @Max decimal(10,2)
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     IF @Min IS NULL OR @Max IS NULL OR @Min > @Max
> >         RETURN 2;
> >     SELECT Reference, PrixCatalogue FROM dbo.Produit
> >     WHERE PrixCatalogue BETWEEN @Min AND @Max
> >     ORDER BY PrixCatalogue;
> >     RETURN 0;
> > END;
> > GO
> > DECLARE @Code int;
> > EXEC @Code = dbo.usp_LBD_C24_AtelierBornesSure @Min = 150.00, @Max = 20.00;
> > SELECT @Code AS CodeBornesInversees;
> > EXEC @Code = dbo.usp_LBD_C24_AtelierBornesSure @Min = 20.00, @Max = 150.00;
> > SELECT @Code AS CodeBornesValides;
> > GO
> > ```
> >
> > `RETURN 2` empêche le `SELECT` sur des paramètres incohérents. Le second appel valide les bornes, produit les lignes et renvoie 0. La branche `IS NULL` évite qu’une comparaison inconnue laisse passer une entrée absente.

> [!question]- Atelier 24.8 — Obtenir le total historique d’une commande
> **Mission.** Crée une procédure qui reçoit le numéro métier et renseigne un paramètre `@Total OUTPUT`. Elle renvoie 0 si la commande existe et 1 si elle est absente.
>
> **Résultat et contrôles.** `COM-001` donne code 0 et total 99,30. Une commande inconnue donne code 1 et total `NULL`.
>
> > [!tip]- Indice
> > Vérifie d’abord `EXISTS`; utilise `SUM(l.Quantite * l.PrixUnitaire)` et remets le paramètre de sortie à `NULL` avant tout calcul.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER PROCEDURE dbo.usp_LBD_C24_AtelierTotal
> >     @Numero nvarchar(30), @Total decimal(12,2) OUTPUT
> > AS
> > BEGIN
> >     SET NOCOUNT ON;
> >     SET @Total = NULL;
> >     IF NOT EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
> >         RETURN 1;
> >     SET @Total = (
> >         SELECT COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0)
> >         FROM dbo.Commande AS co
> >         LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> >         WHERE co.NumeroCommande = @Numero
> >     );
> >     RETURN 0;
> > END;
> > GO
> > DECLARE @Code int, @Montant decimal(12,2);
> > EXEC @Code = dbo.usp_LBD_C24_AtelierTotal
> >     @Numero = N'COM-001', @Total = @Montant OUTPUT;
> > SELECT @Code AS Code, @Montant AS Total;
> > EXEC @Code = dbo.usp_LBD_C24_AtelierTotal
> >     @Numero = N'COM-INCONNUE-24', @Total = @Montant OUTPUT;
> > SELECT @Code AS Code, @Montant AS Total;
> > GO
> > ```
> >
> > La vérification d’existence distingue une commande absente d’une commande vide. `COALESCE` transforme l’agrégat vide d’une commande existante en zéro ; l’absence laisse `@Total` à `NULL`. La seconde exécution ne réutilise pas par accident le total de la première.

## 8. Pratique guidée et contrôle de compréhension

**Ordre recommandé dans SSMS :** ouvrir `52 - Procedures stockees et parametres.sql`, exécuter les lots l'un après l'autre puis consulter les procédures sous `Programmabilité → Procédures stockées`. Si le volet n'est pas actualisé, rafraîchir l'explorateur d'objets. Les procédures du lot sont **en lecture seule** : les commandes `CREATE OR ALTER` modifient leur définition, pas le catalogue.

Si une exécution répond « procédure introuvable », vérifie dans l'ordre **la base active**, **le schéma `dbo`**, **le `GO` après le `CREATE OR ALTER`** et **le nom exact**. Si un paramètre `OUTPUT` semble vide, vérifie qu'il est déclaré et passé avec `OUTPUT` et que la procédure l'affecte dans tous les chemins utiles.

### Questions de synthèse

1. Pourquoi `CREATE OR ALTER PROCEDURE` est-il placé dans son propre lot ?
2. Une procédure qui effectue un `SELECT` écrit-elle automatiquement les résultats dans une table ?
3. Quelle différence entre une **grille retournée**, un `@Montant OUTPUT` et `RETURN 1` ?
4. Que renvoie notre contrat pour une commande inexistante ? Et pour une commande existante sans lignes ?
5. Pourquoi le total d'une commande se calcule-t-il à partir des prix des lignes historiques plutôt qu'avec les prix du catalogue courant ?

**Références :** [Microsoft Learn — Exécuter une procédure](https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/execute-a-stored-procedure?view=sql-server-ver17), [Définir les paramètres](https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/specify-parameters?view=sql-server-ver17), [Récupérer des données](https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/return-data-from-a-stored-procedure?view=sql-server-ver17).

**Pratique de fin de lot :** [[Étape 16 - Exposer un rapport de commande reutilisable|jalon 16]] (obligatoire) et [[Projet 08 - Publier un rapport commercial parametre|projet facultatif]]. La suite est disponible : [[Chapitre 25 - Écrire des fonctions scalaires et tabulaires|chapitre 25 — fonctions utilisateur]], puis erreurs transactionnelles, triggers et SQL dynamique.

- [ ] **Chapitre 24 validé** : huit ateliers réalisés ; appels, valeurs `OUTPUT` et codes de retour testés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[Étape 16 - Exposer un rapport de commande reutilisable|Jalon 16]] · [[01 - Tableau de bord|Progression]]
