---
title: "Chapitre 17 — Créer une base des tables et des contraintes"
type: chapitre
parcours: sql-server-lbd
partie: 3
ordre: 17
obligatoire: true
tags: [sql-server, adventureworks2025, modelisation, ddl]
---

# Chapitre 17 — Créer une base des tables et des contraintes


> [!info] Navigation
> [[Chapitre 16 - Concevoir un modèle relationnel|← Chapitre 16]] · [[00 - Sommaire de la modélisation et des manipulations|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Étape 09 - Construire le schema de gestion commerciale|Jalon 09 après ce chapitre →]] · [[Chapitre 18 - Insérer des données de manière fiable|Chapitre suivant →]]

**Mission métier :** transformer le modèle du chapitre 16 en un vrai schéma SQL Server avec des clés et des règles vérifiées par le moteur.

**Prérequis :** les notions de clés, cardinalités et types du chapitre 16 ; la lecture avec `SELECT` des chapitres précédents. **N'exécute les exemples que sur ton instance de laboratoire autorisée.**

**Tu vas apprendre :** `CREATE DATABASE`, `USE`, `GO`, `CREATE TABLE`, `IDENTITY`, `NOT NULL`, `PRIMARY KEY`, `UNIQUE`, `DEFAULT`, `CHECK`, `FOREIGN KEY`, l'ordre de création des tables et les contrôles par `sys.tables`/`sys.foreign_keys`.

> [!danger] Frontière d'écriture obligatoire
> Le script `31 - Preparation base de laboratoire.sql` crée **`LBD_GestionCommerciale` uniquement si elle n'existe pas**. Le script `32 - Tables et contraintes du laboratoire.sql` travaille exclusivement dans cette base. Il n'existe aucune instruction de modification d'AdventureWorks2025 dans les nouveaux scripts. Avant chaque manipulation, vérifie dans SSMS la base active et **ne lance aucun script si une base de ce nom appartient déjà à quelqu'un d'autre**. Les scripts ne réinitialisent ni ne suppriment les objets existants.

## 1. Du modèle à l'instruction CREATE TABLE

On appelle **DDL** (*Data Definition Language*) les instructions qui définissent les structures. `CREATE TABLE` construit une table ; `CREATE DATABASE` crée une base. À la différence des `SELECT` précédents, ces actions **modifient durablement l'environnement**.

La syntaxe minimale :

```sql
CREATE TABLE dbo.Ex17_Couleur (
    CouleurID int NOT NULL PRIMARY KEY,
    Libelle nvarchar(40) NOT NULL
);
```

- `dbo` est le **schéma SQL Server** ; un schéma est un espace de noms, pas une base distincte.
- Chaque colonne a un nom et un type.
- `NOT NULL` interdit l'absence de valeur.
- `PRIMARY KEY` garantit une valeur non nulle et unique pour chaque ligne.

Ne lance pas cet exemple dans AdventureWorks : sélectionne d'abord la base de laboratoire, comme expliqué ci-dessous.

## 2. Créer une base dédiée et comprendre GO

Le script suivant peut se relancer sans créer plusieurs bases :

```sql
USE [master];
GO
IF DB_ID(N'LBD_GestionCommerciale') IS NULL
BEGIN
    CREATE DATABASE [LBD_GestionCommerciale];
END;
GO
USE [LBD_GestionCommerciale];
GO
SELECT DB_NAME() AS BaseActive;
```

`DB_ID` retourne `NULL` si la base n'existe pas. `IF...BEGIN...END` est ici une **protection fournie par le laboratoire**, pas une notion exigée dans les ateliers : sa programmation détaillée sera étudiée au chapitre 23. L'instruction `GO` n'est pas du T-SQL exécuté par le moteur : **SSMS** l'utilise comme séparateur de lots (*batches*). Elle permet ici de changer proprement de contexte après `CREATE DATABASE`.

**Test :** `DB_NAME()` doit afficher `LBD_GestionCommerciale`. Si la création échoue pour manque de permissions, demande une base d'exercice à l'administrateur ; ne contourne pas les droits sur une instance partagée.

## 3. Identifiants automatiques et colonnes obligatoires

```sql
USE [LBD_GestionCommerciale];
GO
CREATE TABLE dbo.Ex17_Exemple (
    ExempleID int IDENTITY(1,1) NOT NULL,
    Texte nvarchar(80) NOT NULL,
    CONSTRAINT PK_Ex17_Exemple PRIMARY KEY (ExempleID)
);
```

`IDENTITY(1,1)` indique une **valeur de départ** à 1 puis un **incrément** de 1 pour les nouvelles lignes. Il ne faut pas insérer manuellement une valeur dans cette colonne lors des ateliers ordinaires. `IDENTITY` ne garantit pas une suite sans trous ; les valeurs peuvent présenter des écarts après des échecs ou redémarrages. Ne confonds donc pas identifiant technique et numéro de commande affiché au client.

La contrainte nommée `PK_Ex17_Exemple` est équivalente, sur le fond, à une définition de PK en ligne : la forme nommée facilite la lecture des erreurs et la maintenance.

## 4. Empêcher les doublons métier avec UNIQUE

La clé numérique ne suffit pas : elle autoriserait deux produits différents portant tous les deux la référence `CLAV-001`.

```sql
CONSTRAINT UQ_Produit_Reference UNIQUE (Reference)
```

`UNIQUE` garantit que les valeurs non nulles de `Reference` ne se répètent pas ; nous ajoutons également `NOT NULL` pour rendre cette référence obligatoire. En SQL Server, l'interaction entre `UNIQUE` et les colonnes nullables est particulière : il ne faut pas supposer le comportement d'un autre SGBD.

**Important :** `PRIMARY KEY` et `UNIQUE` ne répondent pas au même rôle ici. Une table peut avoir une seule PK et plusieurs contraintes d'unicité métier.

## 5. Valeurs par défaut et règles de validité

```sql
Actif bit NOT NULL
    CONSTRAINT DF_Client_Actif DEFAULT (1)
```

`DEFAULT` fournit une valeur **lorsque la colonne est omise** dans un `INSERT` approprié ; il ne transforme pas magiquement une valeur explicite `NULL` en `1` si la colonne est `NOT NULL`. Le chapitre 18 permettra de constater ce comportement.

```sql
PrixCatalogue decimal(10,2) NOT NULL,
CONSTRAINT CK_Produit_Prix CHECK (PrixCatalogue >= 0)
```

`CHECK` restreint le domaine des valeurs autorisées. `decimal(10,2)` seul n'interdit pas un prix négatif. En SQL Server, un `CHECK` peut laisser passer une condition évaluée à **UNKNOWN** si des `NULL` sont autorisés : `NOT NULL` et `CHECK` peuvent donc être nécessaires ensemble.

Nous fixerons les statuts de commande à `Brouillon`, `Confirmee` ou `Annulee` via un `CHECK`, sans prétendre que cela gère toutes les transitions métier possibles.

## 6. Les clés étrangères suivent le sens de la relation

```sql
CONSTRAINT FK_Commande_Client FOREIGN KEY (ClientID)
    REFERENCES dbo.Client (ClientID)
```

La FK empêche une commande de référencer un client inexistant, mais ne vérifie pas à elle seule qu'une commande contient au moins une ligne : c'est une autre règle métier. Dans notre laboratoire, les suppressions en cascade ne sont **pas activées** ; on évite qu'une suppression de client efface automatiquement un historique de commandes.

Pour une clé primaire composée, la syntaxe est :

```sql
CONSTRAINT PK_LigneCommande PRIMARY KEY (CommandeID, ProduitID)
```

Les deux références doivent correspondre à des lignes existantes dans `Commande` et `Produit`. Un autre exemplaire du même produit dans la même commande violerait la PK composée. Une quantité nulle ou négative sera interdite par un `CHECK`.

## 7. Le modèle complet du laboratoire

Exécute les scripts **dans cet ordre** : `31 - Preparation base de laboratoire.sql`, puis `32 - Tables et contraintes du laboratoire.sql`. Ce second script contient les quatre `CREATE TABLE` complets, avec protections contre une seconde création. En voici les colonnes métier essentielles :

| Table | Colonnes essentielles | Contraintes |
|---|---|---|
| `dbo.Client` | `ClientID`, `Nom`, `Email`, `Actif` | PK, e-mail unique, nom et e-mail obligatoires, défaut sur `Actif` |
| `dbo.Produit` | `ProduitID`, `Reference`, `Libelle`, `PrixCatalogue`, `Actif` | PK, référence unique, prix non négatif |
| `dbo.Commande` | `CommandeID`, `NumeroCommande`, `ClientID`, `DateCommande`, `Statut` | PK, numéro unique, FK client, date et statut par défaut, contrôle des statuts |
| `dbo.LigneCommande` | `CommandeID`, `ProduitID`, `Quantite`, `PrixUnitaire` | PK composée, deux FK, quantité strictement positive, prix non négatif |

**Ordre de création :** les parents (`Client`, `Produit`) d'abord, puis `Commande`, puis `LigneCommande`, parce que les FKs ont besoin de référencer des tables déjà créées.

> [!warning] Scripts reproductibles mais pas destructifs
> Les scripts vérifient si une table existe avant de la créer. **Ils ne réparent pas automatiquement une table existante dont le schéma serait incorrect.** Ne transforme pas cette vérification d'existence en promesse de migration. En cas d'erreur sur une instance partagée, demande conseil au lieu de supprimer des objets.

## 8. Contrôler la structure plutôt que se fier au message « réussi »

```sql
USE [LBD_GestionCommerciale];
SELECT name AS TablePresente
FROM sys.tables
WHERE name IN (N'Client', N'Produit', N'Commande', N'LigneCommande')
ORDER BY name;
```

Résultat attendu sur une base préparée : **quatre noms**, même si leur ordre est alphabétique. Pour voir les liens réellement enregistrés :

```sql
SELECT fk.name AS NomContrainte,
       OBJECT_NAME(fk.parent_object_id) AS TableEnfant,
       OBJECT_NAME(fk.referenced_object_id) AS TableParent
FROM sys.foreign_keys AS fk
WHERE OBJECT_NAME(fk.parent_object_id) IN (N'Commande', N'LigneCommande')
ORDER BY TableEnfant, NomContrainte;
```

Le second résultat doit lister **trois clés étrangères** : `Commande → Client`, `LigneCommande → Commande`, et `LigneCommande → Produit`. Si ces contrôles échouent, ne commence pas les insertions du chapitre 18.

## À toi de pratiquer

Les huit ateliers utilisent uniquement `CREATE TABLE`, les types et contraintes expliqués ici. Pour que les essais ne modifient pas les quatre tables métier du fil rouge, les nouvelles tables commencent par **`Ex17_`**. Chaque corrigé contient un garde-fou empêchant une deuxième création ; ce garde-fou est fourni, pas évalué comme compétence procédurale.
> [!question]- Atelier 17.1 — Créer une table à clé primaire
> **Mission.** Dans `LBD_GestionCommerciale`, définir `dbo.Ex17_Salle` avec un identifiant entier fourni (`SalleID`) et un libellé Unicode obligatoire de 60 caractères.
>
> **Tests.** Après exécution, `OBJECT_ID(N'dbo.Ex17_Salle', N'U')` n’est pas `NULL` ; deux colonnes et une PK.
>
> > [!tip]- Indice
> > Choisis `int`, `nvarchar(60)` et une `PRIMARY KEY` nommée. Le corrigé est protégé contre une deuxième exécution.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex17_Salle', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex17_Salle (
> >         SalleID int NOT NULL,
> >         Libelle nvarchar(60) NOT NULL,
> >         CONSTRAINT PK_Ex17_Salle PRIMARY KEY (SalleID)
> >     );
> > END;
> > ```
> >
> > `SalleID` identifie la ligne et est obligatoire. `Libelle` est Unicode et ne peut pas être `NULL`. Aucun `IDENTITY` n'est demandé ici : l'identifiant est fourni par le système métier, ce qui montre que la génération automatique n'est pas une obligation pour toute PK.
> [!question]- Atelier 17.2 — Produire une identité technique
> **Mission.** Créer `dbo.Ex17_Badge` avec un `BadgeID` automatique (départ 1, pas 1), un `Libelle` obligatoire de 80 caractères et une PK nommée.
>
> **Tests.** La colonne `BadgeID` est à la fois `IDENTITY` et PK ; le script n’écrit aucune ligne.
>
> > [!tip]- Indice
> > `IDENTITY(1,1)` se place dans la définition de la colonne, `PRIMARY KEY` dans la liste des contraintes.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex17_Badge', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex17_Badge (
> >         BadgeID int IDENTITY(1,1) NOT NULL,
> >         Libelle nvarchar(80) NOT NULL,
> >         CONSTRAINT PK_Ex17_Badge PRIMARY KEY (BadgeID)
> >     );
> > END;
> > ```
> >
> > `IDENTITY` générera une valeur lors des futures insertions, mais n'a inséré aucune ligne au moment du `CREATE TABLE`. La PK protège l'unicité ; c'est bien la combinaison de ces deux choix qui correspond à la consigne.
> [!question]- Atelier 17.3 — Distinguer identifiant et référence unique
> **Mission.** Créer `dbo.Ex17_Categorie` avec `CategorieID` automatique, `Code` Unicode obligatoire de 20 caractères, unique, et `Nom` obligatoire de 80 caractères.
>
> **Tests.** Deux contraintes différentes : une PK sur l’identifiant et une `UNIQUE` sur le code métier.
>
> > [!tip]- Indice
> > Ne remplace pas la PK numérique par `UNIQUE` ; la table a besoin des deux.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex17_Categorie', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex17_Categorie (
> >         CategorieID int IDENTITY(1,1) NOT NULL,
> >         Code nvarchar(20) NOT NULL,
> >         Nom nvarchar(80) NOT NULL,
> >         CONSTRAINT PK_Ex17_Categorie PRIMARY KEY (CategorieID),
> >         CONSTRAINT UQ_Ex17_Categorie_Code UNIQUE (Code)
> >     );
> > END;
> > ```
> >
> > Une même catégorie peut changer de nom sans modifier sa PK. `Code` ne peut pas être dupliqué grâce à `UQ_Ex17_Categorie_Code`, et son `NOT NULL` impose une valeur. `UNIQUE` n'autorise pas deux catégories à réutiliser la même référence métier.
> [!question]- Atelier 17.4 — Empêcher les stocks négatifs
> **Mission.** Créer `dbo.Ex17_Stock` : `ProduitCode nvarchar(30)` comme PK, `Stock int` obligatoire avec défaut 0 et contrainte refusant tout stock négatif.
>
> **Tests.** `Stock` a `DEFAULT (0)`, `NOT NULL` et `CHECK (Stock >= 0)` ; aucune identité artificielle ajoutée.
>
> > [!tip]- Indice
> > La valeur par défaut n’empêche pas à elle seule une valeur négative ou explicitement nulle.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex17_Stock', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex17_Stock (
> >         ProduitCode nvarchar(30) NOT NULL,
> >         Stock int NOT NULL CONSTRAINT DF_Ex17_Stock_Stock DEFAULT (0),
> >         CONSTRAINT PK_Ex17_Stock PRIMARY KEY (ProduitCode),
> >         CONSTRAINT CK_Ex17_Stock_Stock CHECK (Stock >= 0)
> >     );
> > END;
> > ```
> >
> > Le `DEFAULT` s'applique lorsque `Stock` est omis dans une future insertion. La PK interdit deux lignes pour le même code ; le `CHECK` rejette les quantités négatives. Sans `NOT NULL`, une valeur manquante pourrait contourner l'intention de la règle.
> [!question]- Atelier 17.5 — Référencer un client existant
> **Mission.** Créer `dbo.Ex17_Message` : `MessageID` automatique, `ClientID` obligatoire, `Contenu nvarchar(250)` obligatoire. Ajouter une FK nommée vers `dbo.Client(ClientID)`.
>
> **Tests.** La relation pointe vers une table parent existante, et non vers un `Nom` de client.
>
> > [!tip]- Indice
> > Place le `FOREIGN KEY (ClientID) REFERENCES dbo.Client (ClientID)` après les colonnes.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex17_Message', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex17_Message (
> >         MessageID int IDENTITY(1,1) NOT NULL,
> >         ClientID int NOT NULL,
> >         Contenu nvarchar(250) NOT NULL,
> >         CONSTRAINT PK_Ex17_Message PRIMARY KEY (MessageID),
> >         CONSTRAINT FK_Ex17_Message_Client FOREIGN KEY (ClientID)
> >             REFERENCES dbo.Client (ClientID)
> >     );
> > END;
> > ```
> >
> > La table `Client` doit déjà exister (script `32`). Une insertion ultérieure avec un `ClientID` absent sera refusée. L'identifiant du message est indépendant du client : un client peut avoir plusieurs messages.
> [!question]- Atelier 17.6 — Créer une clé primaire composée
> **Mission.** Créer `dbo.Ex17_Inscription` pour associer `SalleID` et `BadgeID` des ateliers 17.1 et 17.2. Chaque paire n’est autorisée qu’une fois. Ajouter deux FKs vers les tables déjà créées.
>
> **Tests.** PK composée sur les deux colonnes ; deux FKs ; aucune colonne `InscriptionID` inutile.
>
> > [!tip]- Indice
> > Les deux colonnes sont les composantes de la PK. Une seule de ces colonnes ne suffit pas à identifier une inscription.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex17_Inscription', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex17_Inscription (
> >         SalleID int NOT NULL,
> >         BadgeID int NOT NULL,
> >         CONSTRAINT PK_Ex17_Inscription PRIMARY KEY (SalleID, BadgeID),
> >         CONSTRAINT FK_Ex17_Inscription_Salle FOREIGN KEY (SalleID)
> >             REFERENCES dbo.Ex17_Salle (SalleID),
> >         CONSTRAINT FK_Ex17_Inscription_Badge FOREIGN KEY (BadgeID)
> >             REFERENCES dbo.Ex17_Badge (BadgeID)
> >     );
> > END;
> > ```
> >
> > Le même badge peut être inscrit dans plusieurs salles et la même salle peut accueillir plusieurs badges ; **seule la paire** ne peut se répéter. Les FKs exigent que chaque salle et chaque badge référencés existent. L'ordre des ateliers est donc un prérequis réel à l'exécution de ce code.
> [!question]- Atelier 17.7 — Définir un état contrôlé
> **Mission.** Créer `dbo.Ex17_Demande` avec `DemandeID` automatique, `Titre nvarchar(100)` obligatoire et `Statut nvarchar(20)` obligatoire, par défaut `N'Ouverte'`, autorisé uniquement pour `Ouverte`, `Traitee` et `Annulee`.
>
> **Tests.** Trois statuts admis, une valeur par défaut et un champ obligatoire.
>
> > [!tip]- Indice
> > Utilise une expression `IN` dans une contrainte `CHECK`, comme les filtres du chapitre 06.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex17_Demande', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex17_Demande (
> >         DemandeID int IDENTITY(1,1) NOT NULL,
> >         Titre nvarchar(100) NOT NULL,
> >         Statut nvarchar(20) NOT NULL
> >             CONSTRAINT DF_Ex17_Demande_Statut DEFAULT (N'Ouverte'),
> >         CONSTRAINT PK_Ex17_Demande PRIMARY KEY (DemandeID),
> >         CONSTRAINT CK_Ex17_Demande_Statut CHECK (
> >             Statut IN (N'Ouverte', N'Traitee', N'Annulee')
> >         )
> >     );
> > END;
> > ```
> >
> > Le champ `Statut` est obligatoire. En l'absence d'indication explicite, un nouvel enregistrement prendra la valeur `Ouverte` ; une valeur inconnue échouera sur le `CHECK`. Ce mécanisme valide un domaine de valeurs, mais ne contrôle pas l'ordre des changements de statut.
> [!question]- Atelier 17.8 — Auditer le schéma réellement créé
> **Mission.** Après le script 32, produire deux contrôles : la liste des quatre tables métier et les liens FK entre les tables. Expliquer ce que ne prouvent pas ces seuls contrôles.
>
> **Tests.** 4 tables métier et 3 FKs ; préciser qu’une table préexistante peut avoir une structure incorrecte.
>
> > [!tip]- Indice
> > Interroge `sys.tables`, puis `sys.foreign_keys`; limite la recherche aux noms métier du laboratoire.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT name
> > FROM sys.tables
> > WHERE name IN (N'Client', N'Produit', N'Commande', N'LigneCommande')
> > ORDER BY name;
> >
> > SELECT fk.name,
> >        OBJECT_NAME(fk.parent_object_id) AS TableEnfant,
> >        OBJECT_NAME(fk.referenced_object_id) AS TableParent
> > FROM sys.foreign_keys AS fk
> > WHERE OBJECT_NAME(fk.parent_object_id) IN (N'Commande', N'LigneCommande')
> > ORDER BY TableEnfant, fk.name;
> > ```
> >
> > Le premier contrôle doit faire apparaître les quatre noms. Le second doit montrer les trois FKs attendues, qui garantissent les références parent-enfant. **Limite :** voir le nom d'une table n'atteste ni la définition complète de toutes ses colonnes, ni ses contraintes CHECK ; pour un audit complet on examinerait aussi `sys.columns`, `sys.check_constraints` et `sys.key_constraints`.

## Erreurs classiques et correctifs

| Erreur | Effet | Correction |
|---|---|---|
| Exécuter un `CREATE` dans la mauvaise base | Une table créée au mauvais endroit | Vérifier `DB_NAME()` avant chaque atelier |
| Définir les lignes avant la commande parent | FK impossible à résoudre | Créer les tables parentes en premier |
| Confondre `IDENTITY` et PK | Identifiant généré sans la règle de PK voulue | Définir explicitement les deux |
| Confondre `DEFAULT` et `CHECK` | Valeur fournie invalide toujours possible | Ajouter la contrainte qui encode la règle |
| Omettre `NOT NULL` | Des valeurs absentes peuvent traverser certaines vérifications | Imposer l'obligation métier |
| Relancer aveuglément le script | Objet déjà existant ou états inattendus | Vérifier les gardes et les objets existants |

**Après les huit ateliers, exécute le [[Étape 09 - Construire le schema de gestion commerciale|jalon 09]] : il vérifie que la base métier est prête à recevoir des données.**

- [ ] **Chapitre 17 validé** : tables et contraintes expliquées, huit ateliers effectués, base active contrôlée. #suivi-sql-server-lbd

[[Chapitre 16 - Concevoir un modèle relationnel|← Chapitre 16]] · [[Étape 09 - Construire le schema de gestion commerciale|Jalon 09]] · [[Chapitre 18 - Insérer des données de manière fiable|→ Chapitre 18]]
