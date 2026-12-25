---
title: "Chapitre 31 — Protéger les données par les rôles et permissions"
type: chapitre
parcours: sql-server-lbd
partie: 5
ordre: 31
obligatoire: true
tags: [sql-server, t-sql, pratiques-professionnelles]
---

# Chapitre 31 — Protéger les données par les rôles et permissions

> [!info] Navigation
> [[Chapitre 30 - Mesurer et optimiser les requêtes|← Chapitre précédent]] · [[00 - Sommaire des pratiques professionnelles|Sommaire partie 5]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 32 - Importer exporter sauvegarder et surveiller|Chapitre suivant →]]

**Mission métier :** donner à un analyste un accès de **lecture** à un rapport commercial, sans lui donner la possibilité de changer les commandes ou les produits.

**Prérequis :** schémas (01), vues (20), procédures (24), transactions et sécurité du SQL dynamique (26–28). L'objectif ici est le principe du **moindre privilège**.

**Objectifs :** distinguer authentification et autorisation ; comprendre login, utilisateur de base et rôle ; utiliser `GRANT`, `DENY`, `REVOKE` ; tester réellement des permissions sans créer de compte de connexion.

> [!warning] Aucun compte réel créé
> Les scripts **76 à 79** travaillent uniquement dans `LBD_GestionCommerciale`. Ils créent un **utilisateur `WITHOUT LOGIN`** et un rôle de test : personne ne peut se connecter à SQL Server avec cet utilisateur. Les opérations exigent des permissions de gestion des utilisateurs/rôles dans la base de laboratoire ; si tu ne les as pas, fais la partie conceptuelle avec ton formateur ou administrateur.

## 1. Deux questions différentes : qui es-tu, et que peux-tu faire ?

L'**authentification** vérifie l'identité lors de la connexion à l'instance. L'**autorisation** détermine ensuite les actions permises. Dans une configuration courante, un **login** appartient à l'instance SQL Server, un **user** représente une identité dans une base, et un **rôle de base** regroupe des autorisations. D'autres modèles existent, notamment les utilisateurs contenus et Microsoft Entra selon le déploiement ; notre TP utilise un utilisateur sans login pour éviter toute configuration de mots de passe.

```text
Login/identité de connexion
       ↓ association
Utilisateur de base
       ↓ membre du rôle
Rôle de consultation
       ↓ permissions
SELECT sur un rapport seulement
```

Un rôle n'est **pas** un équivalent de `db_owner`. Donner `db_owner` à une application pour lire un rapport serait disproportionné : ce rôle permet beaucoup plus que la lecture. Les droits doivent être attribués au plus petit périmètre nécessaire.

## 2. Trois verbes à distinguer

- `GRANT` accorde une permission (exemple `SELECT`).
- `DENY` exprime explicitement un refus ; dans de nombreux cas, il l'emporte sur un `GRANT` reçu par un autre chemin, avec des nuances liées aux hiérarchies de permissions et aux propriétaires.
- `REVOKE` **retire un `GRANT` ou un `DENY` explicite** ; il ne signifie pas « interdire à coup sûr ». Des permissions héritées par un autre rôle peuvent encore autoriser l'action.

Ces commandes portent sur un **principal** (utilisateur ou rôle) et un **sécurisable** (objet, schéma, base, etc.). L'exemple suit la forme :

```sql
GRANT SELECT ON OBJECT::dbo.Ex31_Rapport TO LBD_RoleLecture;
DENY INSERT ON OBJECT::dbo.Ex31_Rapport TO LBD_RoleLecture;
REVOKE INSERT ON OBJECT::dbo.Ex31_Rapport FROM LBD_RoleLecture;
```

Les tables métier `dbo.Commande` et `dbo.LigneCommande` ne sont pas ciblées par ce TP.

## 3. Préparer un rôle et un utilisateur sans login

```sql
USE [LBD_GestionCommerciale];
GO
IF USER_ID(N'LBD_LecteurDemo') IS NULL
    CREATE USER [LBD_LecteurDemo] WITHOUT LOGIN;
IF DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture') IS NULL
    CREATE ROLE [LBD_RoleLecture] AUTHORIZATION [dbo];
GO
```

`WITHOUT LOGIN` est volontaire : cet utilisateur ne représente **pas** une nouvelle identité pouvant ouvrir une connexion réseau. Nous le manipulons uniquement pour démontrer le fonctionnement des permissions, avec un compte formateur autorisé à l'imiter.

On ajoute ensuite l'utilisateur au rôle :

```sql
IF NOT EXISTS (
    SELECT 1
    FROM sys.database_role_members AS m
    WHERE m.role_principal_id = DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture')
      AND m.member_principal_id = USER_ID(N'LBD_LecteurDemo')
)
    ALTER ROLE [LBD_RoleLecture] ADD MEMBER [LBD_LecteurDemo];
```

## 4. Donner accès à **un objet** plutôt qu'à toute la base

Le script 76 crée `dbo.Ex31_Rapport`, une table de démonstration contenant une référence et un libellé fictifs. Nous accordons seulement sa lecture au rôle :

```sql
GRANT SELECT ON OBJECT::dbo.Ex31_Rapport TO [LBD_RoleLecture];
DENY INSERT ON OBJECT::dbo.Ex31_Rapport TO [LBD_RoleLecture];
```

En production, on préfère souvent exposer une **vue de reporting** ou une procédure bien délimitée, plutôt que d'accorder `SELECT` sur toutes les tables sources. Le droit sur la vue n'autorise pas automatiquement une exploration arbitraire du schéma ; les chaînes de propriété et les permissions d'exécution doivent néanmoins être auditées, car la sécurité effective dépend du contexte.

## 5. Lire les permissions configurées

```sql
SELECT pr.name AS Principal,
       pe.permission_name,
       pe.state_desc,
       OBJECT_NAME(pe.major_id) AS Objet
FROM sys.database_permissions AS pe
JOIN sys.database_principals AS pr ON pr.principal_id = pe.grantee_principal_id
WHERE pr.name = N'LBD_RoleLecture'
ORDER BY pe.permission_name;
```

`GRANT` et `DENY` apparaissent dans les métadonnées. Mais **lister des règles ne prouve pas toujours l'autorisation finale** : les appartenances et les contextes s'additionnent. Pour la validation, on peut tester via `EXECUTE AS USER` dans une base de test et revenir impérativement avec `REVERT`.

```sql
EXECUTE AS USER = N'LBD_LecteurDemo';
SELECT USER_NAME() AS IdentiteCourante,
       HAS_PERMS_BY_NAME(N'dbo.Ex31_Rapport', N'OBJECT', N'SELECT') AS PeutLire,
       HAS_PERMS_BY_NAME(N'dbo.Ex31_Rapport', N'OBJECT', N'INSERT') AS PeutInserer;
REVERT;
```

Le premier indicateur doit valoir `1` ; le second `0`. Si la commande échoue avant `REVERT`, **ne continue pas à exécuter des requêtes sous une identité inattendue** : inspecte ton contexte avec `SELECT USER_NAME()` et restaure-le si nécessaire.

## 6. Les règles à mémoriser

N'inscris jamais de mots de passe en clair dans des notes de cours ou scripts partagés. Privilégie l'authentification intégrée ou un gestionnaire de secrets adapté. Évite `db_owner`, `sysadmin` et les permissions au niveau du schéma entier pour une simple consultation. Avant d'exécuter une migration des droits, conserve un inventaire des permissions existantes, teste sur un compte réellement limité et documente le résultat. **Une procédure paramétrée contre l'injection ne remplace pas les droits SQL Server.**

**Sources techniques :** [Principes de sécurité SQL Server](https://learn.microsoft.com/en-us/sql/relational-databases/security/sql-server-security-best-practices?view=sql-server-ver17) et [Permissions du moteur](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/getting-started-with-database-engine-permissions?view=sql-server-ver17).

## Ateliers d’application

### Atelier 1 — Identifier le contexte SQL courant

> [!question]- Atelier 1 — Identifier le contexte SQL courant
> Dans la base de laboratoire, affiche la base, l’utilisateur courant de base et le login courant.

**Résultat attendu :** Un enregistrement ; aucune modification de droits.

> [!tip]- Indice pour l'atelier 1
> `DB_NAME()`, `USER_NAME()` et `SUSER_SNAME()` sont des fonctions de contexte.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> SELECT DB_NAME() AS BaseActuelle,
>        USER_NAME() AS UtilisateurBase,
>        SUSER_SNAME() AS LoginInstance;
> ```
>
> **Pourquoi :** L’identité du login et celle dans la base peuvent différer ; l’affichage aide à savoir quel jeu de permissions s’applique.
>
> **À vérifier :** `BaseActuelle` doit être `LBD_GestionCommerciale`.

### Atelier 2 — Créer un utilisateur sans login

> [!question]- Atelier 2 — Créer un utilisateur sans login
> Crée `LBD_LecteurDemo` uniquement s’il n’existe pas déjà.

**Résultat attendu :** Un principal de base de type `SQL_USER`, incapable de se connecter sans autre mécanisme.

> [!tip]- Indice pour l'atelier 2
> Teste `USER_ID` puis utilise `WITHOUT LOGIN`.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> IF USER_ID(N'LBD_LecteurDemo') IS NULL
>     CREATE USER [LBD_LecteurDemo] WITHOUT LOGIN;
> SELECT name, type_desc, authentication_type_desc
> FROM sys.database_principals WHERE name = N'LBD_LecteurDemo';
> ```
>
> **Pourquoi :** Un utilisateur de base n’exige pas ici de mot de passe ; nous ne créons aucun login d’instance.
>
> **À vérifier :** Nécessite les permissions pour créer un utilisateur dans le laboratoire.

### Atelier 3 — Créer et attribuer un rôle

> [!question]- Atelier 3 — Créer et attribuer un rôle
> Crée `LBD_RoleLecture` puis ajoute `LBD_LecteurDemo` si cette appartenance n’existe pas.

**Résultat attendu :** Une seule appartenance au rôle, même après relance.

> [!tip]- Indice pour l'atelier 3
> Cherche dans `sys.database_role_members` avant `ALTER ROLE`.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> IF DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture') IS NULL
>     CREATE ROLE [LBD_RoleLecture] AUTHORIZATION [dbo];
> IF NOT EXISTS (
>  SELECT 1 FROM sys.database_role_members
>  WHERE role_principal_id = DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture')
>  AND member_principal_id = USER_ID(N'LBD_LecteurDemo'))
>     ALTER ROLE [LBD_RoleLecture] ADD MEMBER [LBD_LecteurDemo];
> ```
>
> **Pourquoi :** La garde évite une erreur au second passage ; une identité reçoit ses permissions par l’appartenance au rôle.
>
> **À vérifier :** Exécute l’atelier 2 avant ce script.

### Atelier 4 — Accorder la lecture sur le seul rapport

> [!question]- Atelier 4 — Accorder la lecture sur le seul rapport
> Donne `SELECT` au rôle sur la table fictive `dbo.Ex31_Rapport`.

**Résultat attendu :** Une permission explicite `GRANT SELECT` sur un seul objet.

> [!tip]- Indice pour l'atelier 4
> `GRANT SELECT ON OBJECT::... TO ...`.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> GRANT SELECT ON OBJECT::dbo.Ex31_Rapport TO [LBD_RoleLecture];
> SELECT state_desc, permission_name
> FROM sys.database_permissions
> WHERE grantee_principal_id = DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture')
>   AND major_id = OBJECT_ID(N'dbo.Ex31_Rapport');
> ```
>
> **Pourquoi :** Le périmètre `OBJECT::` évite d’autoriser une lecture générale de toutes les tables de la base.
>
> **À vérifier :** Préparer la table avec le script 76.

### Atelier 5 — Refuser explicitement l’insertion

> [!question]- Atelier 5 — Refuser explicitement l’insertion
> Ajoute un `DENY INSERT` sur la même table, puis inspecte les règles.

**Résultat attendu :** Le rôle possède `GRANT SELECT` et `DENY INSERT`.

> [!tip]- Indice pour l'atelier 5
> `DENY` ne remplace pas le `GRANT` de lecture.

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> DENY INSERT ON OBJECT::dbo.Ex31_Rapport TO [LBD_RoleLecture];
> SELECT permission_name, state_desc
> FROM sys.database_permissions
> WHERE grantee_principal_id = DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture')
>   AND major_id = OBJECT_ID(N'dbo.Ex31_Rapport')
> ORDER BY permission_name;
> ```
>
> **Pourquoi :** On sépare le droit de consulter du droit de créer des lignes ; `DENY INSERT` retire explicitement cette capacité au rôle.
>
> **À vérifier :** N’utilise pas une véritable table client pour la démonstration.

### Atelier 6 — Tester les droits du compte fictif

> [!question]- Atelier 6 — Tester les droits du compte fictif
> À l’aide d’une session autorisée à `EXECUTE AS`, teste `SELECT` et `INSERT` sans modifier de ligne, puis reviens au contexte initial.

**Résultat attendu :** Lecture permise (1), insertion refusée (0) ; utilisateur courant restauré.

> [!tip]- Indice pour l'atelier 6
> `HAS_PERMS_BY_NAME` vérifie un droit sans exécuter le DML correspondant.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> EXECUTE AS USER = N'LBD_LecteurDemo';
> SELECT USER_NAME() AS Utilisateur,
>        HAS_PERMS_BY_NAME(N'dbo.Ex31_Rapport', N'OBJECT', N'SELECT') AS Lire,
>        HAS_PERMS_BY_NAME(N'dbo.Ex31_Rapport', N'OBJECT', N'INSERT') AS Inserer;
> REVERT;
> SELECT USER_NAME() AS RetourIdentiteInitiale;
> ```
>
> **Pourquoi :** L’impersonation permet une recette d’autorisations sans créer de mot de passe ni de nouvelle connexion réseau.
>
> **À vérifier :** Si l’impersonation n’est pas autorisée, demander au formateur : ne pas changer les droits du serveur.

### Atelier 7 — Retirer un refus explicite

> [!question]- Atelier 7 — Retirer un refus explicite
> Retire uniquement le `DENY INSERT` sur `Ex31_Rapport` avec `REVOKE`, puis affiche les permissions explicites.

**Résultat attendu :** Il n’y a plus de ligne `DENY INSERT` pour ce rôle.

> [!tip]- Indice pour l'atelier 7
> La syntaxe de `REVOKE` utilise `FROM`, pas `TO`.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> REVOKE INSERT ON OBJECT::dbo.Ex31_Rapport FROM [LBD_RoleLecture];
> SELECT permission_name, state_desc
> FROM sys.database_permissions
> WHERE grantee_principal_id = DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture')
>   AND major_id = OBJECT_ID(N'dbo.Ex31_Rapport');
> ```
>
> **Pourquoi :** `REVOKE` supprime l’expression explicite de la permission ; il ne garantit pas à lui seul qu’aucun autre chemin ne permet `INSERT`.
>
> **À vérifier :** Il reste normalement `GRANT SELECT`.

### Atelier 8 — Établir l’inventaire des rôles

> [!question]- Atelier 8 — Établir l’inventaire des rôles
> Liste les membres du rôle de lecture et les permissions directement accordées à ce rôle.

**Résultat attendu :** Le compte fictif apparaît avec ses droits explicites.

> [!tip]- Indice pour l'atelier 8
> Joins `sys.database_role_members` à `sys.database_principals`.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> SELECT rolep.name AS RoleNom, membre.name AS Membre
> FROM sys.database_role_members AS rm
> JOIN sys.database_principals AS rolep ON rolep.principal_id = rm.role_principal_id
> JOIN sys.database_principals AS membre ON membre.principal_id = rm.member_principal_id
> WHERE rolep.name = N'LBD_RoleLecture';
> SELECT permission_name, state_desc
> FROM sys.database_permissions
> WHERE grantee_principal_id = DATABASE_PRINCIPAL_ID(N'LBD_RoleLecture');
> ```
>
> **Pourquoi :** L’audit sépare appartenance et permissions ; une liste des membres seule ne dit pas ce qu’ils peuvent effectuer.
>
> **À vérifier :** Capture les deux résultats et commente le principe du moindre privilège.

## Pour aller plus loin

Passe au [[Étape 23 - Publier un accès de lecture minimale|jalon 23]]. Les laboratoires associés sont détaillés dans [[Laboratoires professionnels - Temporaire performance droits et exploitation|le guide des scripts 68 à 83]].

- [ ] **Chapitre 31 validé** : démonstrations comprises, huit ateliers réalisés et résultats contrôlés dans SSMS. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire de la partie 5]] · [[01 - Tableau de bord|Progression]]
