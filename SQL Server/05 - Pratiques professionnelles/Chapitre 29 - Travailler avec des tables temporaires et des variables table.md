---
title: "Chapitre 29 — Travailler avec des tables temporaires et des variables table"
type: chapitre
parcours: sql-server-lbd
partie: 5
ordre: 29
obligatoire: true
tags: [sql-server, t-sql, pratiques-professionnelles]
---

# Chapitre 29 — Travailler avec des tables temporaires et des variables table

> [!info] Navigation
> [[Chapitre 28 - Construire du SQL dynamique sécurisé|← Chapitre précédent]] · [[00 - Sommaire des pratiques professionnelles|Sommaire partie 5]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 30 - Mesurer et optimiser les requêtes|Chapitre suivant →]]

**Mission métier :** préparer un rapport de commandes en plusieurs opérations sans créer une nouvelle table permanente à chaque étape.

**Prérequis :** `SELECT`, jointures (09–10), agrégations (08), CTE (14), transactions (21) et variables (22). Aucun apprentissage de curseur ou de traitement ligne par ligne n'est nécessaire.

**Objectifs :** choisir entre CTE, table temporaire locale et variable table ; gérer leur portée ; inspecter un résultat intermédiaire ; éviter des doublons lors des jointures.

> [!warning] Environnement
> Exécuter les scripts **68 à 71** dans `LBD_GestionCommerciale` après les scripts **31, 32, 33**. Les tables temporaires résident dans `tempdb`, mais les requêtes lisent uniquement le laboratoire. **Aucune donnée commerciale permanente n'est modifiée.**

## 1. Pourquoi conserver un résultat intermédiaire ?

Une CTE nomme une expression de requête pour l'instruction qui suit. Elle ne crée **pas nécessairement une copie physique** de ses lignes : l'optimiseur décide du plan. Si plusieurs vérifications doivent utiliser le même sous-ensemble, une table temporaire est souvent plus simple à consulter, à indexer et à réemployer ; ce n'est **pas une promesse** qu'elle sera toujours plus rapide.

Dans notre rapport commercial, nous voulons d'abord calculer le montant par commande, puis vérifier les montants et isoler les commandes dépassant un seuil. Une table temporaire matérialise ce travail intermédiaire et possède un cycle de vie limité.

| Outil | Portée pratique | Index/statistiques | Bon usage |
|---|---|---|---|
| CTE `WITH` | Instruction qui suit immédiatement | Pas d'index propre à la CTE | Rendre une requête unique lisible |
| Table temporaire `#Nom` | Session/connexion créatrice, avec nuances dans les procédures | Index possibles, statistiques gérées par SQL Server | Réemploi entre plusieurs instructions |
| Variable table `@Nom` | Lot, procédure ou fonction où elle est déclarée | Index via contraintes ou déclaration adaptée, statistiques de colonnes limitées | Petits ensembles et structures simples |

Les **tables temporaires globales** `##Nom` peuvent être visibles d'autres sessions : nous les mentionnons mais **n'en créons pas** dans le laboratoire partagé.

## 2. Créer une table temporaire locale

```sql
USE [LBD_GestionCommerciale];
GO
IF OBJECT_ID(N'tempdb..#MontantCommande') IS NOT NULL
    DROP TABLE #MontantCommande;

SELECT c.NumeroCommande,
       SUM(l.Quantite * l.PrixUnitaire) AS Montant
INTO #MontantCommande
FROM dbo.Commande AS c
JOIN dbo.LigneCommande AS l ON l.CommandeID = c.CommandeID
GROUP BY c.NumeroCommande;

SELECT NumeroCommande, Montant
FROM #MontantCommande
ORDER BY NumeroCommande;
```

`SELECT ... INTO #MontantCommande` crée la table et y copie les lignes de la requête. Nous agrégons **avant** la copie : une commande comportant plusieurs références produit occupe une seule ligne. Le tableau de la base initiale doit présenter `COM-001` à `99.30` et `COM-002` à `149.00`, si tu n'as pas changé les données des scripts de départ.

Le préfixe `#` signale une table locale, non une variable. SQL Server place sa structure dans `tempdb`. Le nom simplifié est propre à la session ; une autre connexion ne consulte pas directement ce même objet.

## 3. Réutilisation, index et suppression

```sql
CREATE UNIQUE INDEX IX_MontantCommande_Numero
    ON #MontantCommande (NumeroCommande);

SELECT NumeroCommande, Montant
FROM #MontantCommande
WHERE Montant >= 100
ORDER BY Montant DESC, NumeroCommande;

DROP TABLE #MontantCommande;
```

L'index est possible parce que `#MontantCommande` est une vraie table temporaire ; la contrainte d'unicité est cohérente avec l'agrégation par numéro. **Ne réexécute pas `CREATE INDEX` sur la même table sans la recréer**, sinon l'index existe déjà. Le `DROP` concerne cette table temporaire seulement. Il ne supprime aucune commande.

## 4. Variable table et portée d'un lot

```sql
DECLARE @Commandes TABLE (
    NumeroCommande nvarchar(30) NOT NULL PRIMARY KEY,
    Montant decimal(18,2) NOT NULL
);

INSERT INTO @Commandes (NumeroCommande, Montant)
SELECT c.NumeroCommande, SUM(l.Quantite * l.PrixUnitaire)
FROM dbo.Commande AS c
JOIN dbo.LigneCommande AS l ON l.CommandeID = c.CommandeID
GROUP BY c.NumeroCommande;

SELECT NumeroCommande, Montant FROM @Commandes;
```

Une variable table se déclare avec `DECLARE`, et non `CREATE TABLE`. Sa portée se termine à la fin du **lot** : dans SSMS, ajouter `GO` entre `DECLARE` et `SELECT` provoque une erreur de variable non déclarée. En revanche, une `#temp` créée hors procédure peut survivre à plusieurs `GO` tant que l'on conserve **la même connexion**. Cela ne signifie pas qu'elle survive à la fermeture de SSMS.

> [!important] `GO` n'est pas une instruction SQL Server
> `GO` délimite les lots envoyés au serveur par des outils comme SSMS. Évite de l'insérer au milieu d'un exemple utilisant encore des variables `@...` déclarées plus haut.

## 5. Compter sans provoquer une multiplication de lignes

Une erreur fréquente est de joindre `Commande` à `LigneCommande`, puis de compter les commandes avec `COUNT(*)`. On compte alors des **lignes de détail**, pas forcément des commandes distinctes.

```sql
SELECT COUNT(*) AS NombreLignesDetail
FROM dbo.Commande AS c
JOIN dbo.LigneCommande AS l ON l.CommandeID = c.CommandeID;

SELECT COUNT(DISTINCT c.CommandeID) AS NombreCommandesAvecLigne
FROM dbo.Commande AS c
JOIN dbo.LigneCommande AS l ON l.CommandeID = c.CommandeID;
```

Sur le jeu initial, la première expression retourne trois lignes de détail et la seconde deux commandes distinctes. Notre étape de préparation doit donc regrouper par commande **avant** de rejoindre des agrégats supplémentaires.

## 6. Comment choisir en pratique ?

Si le résultat ne sert qu'une fois et que la requête reste compréhensible, commence par une **CTE**. Si tu dois lancer plusieurs requêtes sur le même ensemble, isoler une étape de débogage ou ajouter un index sur ce résultat, envisage une **table `#temp`**. Pour un petit ensemble délimité à un seul lot, une variable table est parfois pratique. Sur des données volumineuses, mesure : cardinalité, statistiques et plan d'exécution rendent les performances dépendantes du contexte.

**Source technique :** [CREATE TABLE (Transact-SQL) — Microsoft Learn](https://learn.microsoft.com/fr-fr/sql/t-sql/statements/create-table-transact-sql?view=sql-server-ver17).

## Ateliers d’application

### Atelier 1 — Matérialiser les commandes

> [!question]- Atelier 1 — Matérialiser les commandes
> Crée une table locale `#C29_Commandes` avec le numéro de chaque commande ayant au moins une ligne et son montant. Classe par numéro.

**Résultat attendu :** Une ligne par commande ; initialement `COM-001 = 99.30` et `COM-002 = 149.00`.

> [!tip]- Indice pour l'atelier 1
> Utilise `SELECT ... INTO` et `GROUP BY c.NumeroCommande`.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> IF OBJECT_ID(N'tempdb..#C29_Commandes') IS NOT NULL DROP TABLE #C29_Commandes;
> SELECT c.NumeroCommande, SUM(l.Quantite * l.PrixUnitaire) AS Montant
> INTO #C29_Commandes
> FROM dbo.Commande AS c
> JOIN dbo.LigneCommande AS l ON l.CommandeID = c.CommandeID
> GROUP BY c.NumeroCommande;
> SELECT NumeroCommande, Montant FROM #C29_Commandes ORDER BY NumeroCommande;
> ```
>
> **Pourquoi :** La somme se fait sur les lignes de la commande ; le regroupement produit un seul montant par numéro.
>
> **À vérifier :** Sur base de départ, compare les deux montants avec le script 33.

### Atelier 2 — Filtrer un montant intermédiaire

> [!question]- Atelier 2 — Filtrer un montant intermédiaire
> En réutilisant `#C29_Commandes` de l’atelier 1, affiche les commandes de montant strictement supérieur à `100.00`.

**Résultat attendu :** Sur les données initiales, seul `COM-002` apparaît.

> [!tip]- Indice pour l'atelier 2
> N’utilise pas de nouvelle jointure : la colonne `Montant` existe déjà.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> SELECT NumeroCommande, Montant FROM #C29_Commandes
> WHERE Montant > 100.00 ORDER BY Montant DESC, NumeroCommande;
> ```
>
> **Pourquoi :** Le filtre porte sur le montant **déjà agrégé** ; `COM-001` (99.30) n’atteint pas le seuil.
>
> **À vérifier :** Exécute après l’atelier 1, dans la même connexion.

### Atelier 3 — Créer une table temporaire explicitement

> [!question]- Atelier 3 — Créer une table temporaire explicitement
> Crée `#C29_Clients` avec `Email nvarchar(255)` et `Nom nvarchar(100)`, puis copie les clients actifs.

**Résultat attendu :** Les clients actifs présents dans la source apparaissent une fois chacun.

> [!tip]- Indice pour l'atelier 3
> Déclare les colonnes avec `CREATE TABLE`, puis `INSERT ... SELECT`.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> IF OBJECT_ID(N'tempdb..#C29_Clients') IS NOT NULL DROP TABLE #C29_Clients;
> CREATE TABLE #C29_Clients (Email nvarchar(255) NOT NULL, Nom nvarchar(100) NOT NULL);
> INSERT INTO #C29_Clients (Email, Nom)
> SELECT Email, Nom FROM dbo.Client WHERE Actif = 1;
> SELECT Email, Nom FROM #C29_Clients ORDER BY Email;
> ```
>
> **Pourquoi :** On sépare définition et chargement, ce qui permet de contrôler précisément les types de colonnes.
>
> **À vérifier :** Aucune insertion ne se produit dans `dbo.Client`.

### Atelier 4 — Indexer une table locale

> [!question]- Atelier 4 — Indexer une table locale
> Sur `#C29_Clients`, crée un index unique sur `Email`, puis vérifie sa présence dans `tempdb.sys.indexes`.

**Résultat attendu :** Un index nommé `IX_C29_Clients_Email` est visible.

> [!tip]- Indice pour l'atelier 4
> Une table temporaire locale accepte `CREATE UNIQUE INDEX`.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> CREATE UNIQUE INDEX IX_C29_Clients_Email ON #C29_Clients (Email);
> SELECT name FROM tempdb.sys.indexes
> WHERE object_id = OBJECT_ID(N'tempdb..#C29_Clients') AND name = N'IX_C29_Clients_Email';
> ```
>
> **Pourquoi :** L’unicité est cohérente avec la contrainte `UQ_Client_Email` de la source ; elle protège aussi le jeu copié.
>
> **À vérifier :** Recrée la table de l’atelier 3 avant de rejouer cette instruction.

### Atelier 5 — Déclarer une variable table

> [!question]- Atelier 5 — Déclarer une variable table
> Dans un seul lot, déclare `@C29_Produits` avec `Reference` et `PrixCatalogue`, et place-y uniquement les produits actifs.

**Résultat attendu :** Un jeu borné par le nombre de produits actifs, sans créer de table permanente.

> [!tip]- Indice pour l'atelier 5
> La variable table est définie avec `DECLARE @... TABLE`.

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> DECLARE @C29_Produits TABLE
>   (Reference nvarchar(30) NOT NULL PRIMARY KEY, PrixCatalogue decimal(10,2) NOT NULL);
> INSERT INTO @C29_Produits (Reference, PrixCatalogue)
> SELECT Reference, PrixCatalogue FROM dbo.Produit WHERE Actif = 1;
> SELECT Reference, PrixCatalogue FROM @C29_Produits ORDER BY Reference;
> ```
>
> **Pourquoi :** La clé primaire sur la référence préserve une ligne par produit ; toutes les instructions restent dans le même lot.
>
> **À vérifier :** N’ajoute aucun `GO` avant le `SELECT` final.

### Atelier 6 — Comparer portée de variable et de #temp

> [!question]- Atelier 6 — Comparer portée de variable et de #temp
> Explique puis teste la portée d’une variable table et d’une `#temp` à travers `GO`. Écris **une démonstration qui réussit** pour la `#temp`.

**Résultat attendu :** La `#temp` reste utilisable après `GO` dans la même connexion ; une variable table ne le serait pas.

> [!tip]- Indice pour l'atelier 6
> Crée une `#temp`, puis place `GO` avant le `SELECT`.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> CREATE TABLE #C29_Portee (Nombre int NOT NULL);
> INSERT INTO #C29_Portee (Nombre) VALUES (7);
> GO
> SELECT Nombre FROM #C29_Portee;
> DROP TABLE #C29_Portee;
> ```
>
> **Pourquoi :** `GO` sépare deux lots, pas les sessions ; la table locale reste visible. Une variable `@...` déclarée avant `GO` serait hors portée.
>
> **À vérifier :** Résultat unique `7`. Exécute dans une seule fenêtre SSMS sans changer de connexion.

### Atelier 7 — Compter les commandes correctement

> [!question]- Atelier 7 — Compter les commandes correctement
> Compare le nombre de lignes après jointure au nombre de commandes distinctes ayant une ligne.

**Résultat attendu :** Sur la base initiale : 3 lignes de détail et 2 commandes.

> [!tip]- Indice pour l'atelier 7
> Utilise `COUNT(*)` et `COUNT(DISTINCT ...)` dans deux requêtes.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> SELECT COUNT(*) AS Lignes FROM dbo.Commande AS c
> JOIN dbo.LigneCommande AS l ON l.CommandeID = c.CommandeID;
> SELECT COUNT(DISTINCT c.CommandeID) AS Commandes FROM dbo.Commande AS c
> JOIN dbo.LigneCommande AS l ON l.CommandeID = c.CommandeID;
> ```
>
> **Pourquoi :** Une commande peut contenir plusieurs produits, donc `COUNT(*)` après jointure ne compte pas les commandes.
>
> **À vérifier :** Les résultats peuvent augmenter si tu as ajouté des commandes depuis le script 33.

### Atelier 8 — Nettoyer ses résultats intermédiaires

> [!question]- Atelier 8 — Nettoyer ses résultats intermédiaires
> Supprime uniquement les deux tables locales `#C29_Commandes` et `#C29_Clients` si elles existent ; prouve qu’elles ne sont plus visibles.

**Résultat attendu :** `OBJECT_ID` vaut `NULL` pour les deux après nettoyage.

> [!tip]- Indice pour l'atelier 8
> Utilise `DROP TABLE IF EXISTS` sur des tables temporaires.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> DROP TABLE IF EXISTS #C29_Commandes;
> DROP TABLE IF EXISTS #C29_Clients;
> SELECT OBJECT_ID(N'tempdb..#C29_Commandes') AS CommandesRestantes,
>        OBJECT_ID(N'tempdb..#C29_Clients') AS ClientsRestants;
> ```
>
> **Pourquoi :** Seules les structures temporaires de la connexion sont ciblées ; les tables `dbo` restent intactes.
>
> **À vérifier :** Deux valeurs `NULL` attendues.

## Pour aller plus loin

Passe au [[Étape 21 - Consolider un rapport de commandes en plusieurs phases|jalon 21]]. Les laboratoires associés sont détaillés dans [[Laboratoires professionnels - Temporaire performance droits et exploitation|le guide des scripts 68 à 83]].

- [ ] **Chapitre 29 validé** : démonstrations comprises, huit ateliers réalisés et résultats contrôlés dans SSMS. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire de la partie 5]] · [[01 - Tableau de bord|Progression]]
