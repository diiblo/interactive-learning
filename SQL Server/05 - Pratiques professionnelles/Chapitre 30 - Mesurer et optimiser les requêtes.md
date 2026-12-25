---
title: "Chapitre 30 — Mesurer et optimiser les requêtes"
type: chapitre
parcours: sql-server-lbd
partie: 5
ordre: 30
obligatoire: true
tags: [sql-server, t-sql, pratiques-professionnelles]
---

# Chapitre 30 — Mesurer et optimiser les requêtes

> [!info] Navigation
> [[Chapitre 29 - Travailler avec des tables temporaires et des variables table|← Chapitre précédent]] · [[00 - Sommaire des pratiques professionnelles|Sommaire partie 5]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 31 - Protéger les données par les rôles et permissions|Chapitre suivant →]]

**Mission métier :** rendre un rapport de recherche plus prévisible lorsque le catalogue grandit, en **mesurant** avant de modifier le schéma.

**Prérequis :** `WHERE` (04), tri (03), fonctions (07), `JOIN` (09), CTE (14), création de tables (17) et tables temporaires (29).

**Objectifs :** distinguer temps observé, lectures logiques et coût estimé ; comprendre index clustered/nonclustered ; lire un plan ; reconnaître les prédicats SARGables ; découvrir les statistiques et Query Store.

> [!warning] Conditions de test
> Les scripts **72 à 75** utilisent une table de test `dbo.Ex30_ProduitPerf` dans `LBD_GestionCommerciale`. **Ils ne modifient pas AdventureWorks2025.** Les opérations `CREATE INDEX` exigent les permissions appropriées. Les résultats de performances dépendent de la machine : aucune durée ni stratégie d'accès ne peut être garantie.

## 1. Pourquoi une requête devient-elle lente ?

Une requête peut avoir besoin de beaucoup de lignes, provoquer de nombreuses lectures, manquer d'un index utile, comparer des types incompatibles ou utiliser un plan mal adapté à la distribution actuelle des valeurs. Le nombre de millisecondes seul n'explique pas la cause : il varie avec le cache, les tâches concurrentes et le matériel.

Sur un jeu de seulement trois produits, le moteur peut choisir de lire toute la table même si un index existe ; **ce n'est pas forcément une erreur**. Pour disposer d'un jeu un peu plus représentatif, nous créons une table isolée d'environ 2 000 lignes. Elle n'est pas une simulation fidèle d'une base de production, simplement une matière de TP reproductible.

## 2. Index : image mentale et limites

Un index ressemble à un répertoire organisé selon une ou plusieurs clés. Un index **nonclustered** stocke les clés d'index avec une manière de retrouver la ligne correspondante. Un index **clustered** détermine l'organisation physique logique de la table autour d'une structure de clés ; l'ordre d'affichage d'un `SELECT` reste non garanti sans `ORDER BY`.

Les index accélèrent *potentiellement* certaines lectures mais rendent les écritures et leur maintenance plus coûteuses. Ils consomment aussi de l'espace. Sur un index composé `(A, B)`, les recherches démarrant par `A` tirent souvent mieux profit de l'index que celles qui ne filtrent que sur `B`.

```sql
USE [LBD_GestionCommerciale];
GO
-- Dans le laboratoire, cette table est préparée par le script 72.
SELECT name, type_desc, is_unique
FROM sys.indexes
WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf')
ORDER BY index_id;
```

**Point essentiel du laboratoire :** la contrainte `UNIQUE` sur `CodeProduit`, définie dans le script 72, entraîne déjà la création automatique d’un **index unique**. Ajouter un deuxième index sur la même clé ne permet donc pas d’étudier honnêtement le passage d’une recherche sans index à une recherche indexée. Pour l'expérience avant/après, nous utiliserons plutôt `PrixCatalogue`, qui ne possède pas d’index propre au départ. L’index `IX_Ex30_PrixCatalogue` pourra ensuite être créé avec `CodeProduit` en colonne incluse.

Un index présent dans le catalogue n'implique pas qu'il sera utilisé à chaque requête.

## 3. Mesurer des lectures logiques

```sql
SET STATISTICS IO ON;
SELECT CodeProduit, PrixCatalogue
FROM dbo.Ex30_ProduitPerf
WHERE CodeProduit = N'PERF-01234';
SET STATISTICS IO OFF;
```

SSMS affiche les lectures dans l'onglet **Messages**. Les **lectures logiques** correspondent aux pages demandées depuis le cache de données ; elles ne sont pas équivalentes aux accès physiques au disque. Compare deux requêtes dans les mêmes conditions, plusieurs fois, avec le **même résultat métier**. Ne publie pas une conclusion de performance à partir d'un seul passage.

## 4. Comprendre un plan d'exécution

Dans SSMS, utilise « Inclure le plan d'exécution réel » (raccourci usuel `Ctrl+M`), puis exécute la requête. Examine : opérateurs `Index Seek`, `Index Scan` ou `Table Scan` si présents, nombre de lignes **estimées** versus **réelles**, avertissements, tris et recherches par clé (`Key Lookup`). Le « coût en pourcentage » d'un plan n'est **pas un chronomètre absolu** : ne compare pas naïvement des pourcentages de deux plans distincts.

Le **plan estimé** n'exécute pas la requête ; le plan **réel** reflète les opérations choisies et expose des informations d'exécution. La visualisation nécessite les permissions suffisantes, notamment `SHOWPLAN` selon le contexte.

## 5. Rendre un filtre exploitable par un index

Compare ces deux filtres portant sur la **même population** :

```sql
-- Préfixe recherché sur CodeProduit.
SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
WHERE CodeProduit LIKE N'PERF-01%';

SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
WHERE LEFT(CodeProduit, 7) = N'PERF-01';
```

Sur les références formatées `PERF-00001` à `PERF-02000`, les deux prédicats sélectionnent les mêmes références `PERF-01...` ; cependant, appliquer `LEFT` directement à la colonne peut empêcher l'optimiseur de chercher efficacement dans un index classique sur la colonne entière. On parle de prédicat **SARGable** quand une structure d'index peut plus facilement en exploiter la forme.

Attention : `LIKE '%texte'` avec un caractère générique initial n'a pas les mêmes propriétés qu'une recherche par préfixe. Et l'optimiseur reste libre de choisir un scan si le coût estimé lui paraît meilleur.

## 6. Statistiques et estimations

L'optimiseur utilise notamment des **statistiques** pour estimer combien de lignes satisferont un prédicat. Des estimations très inexactes peuvent affecter la stratégie des jointures et la mémoire attribuée. SQL Server gère automatiquement de nombreuses statistiques, mais les décisions administratives dépendent du volume et de la charge réelle.

Ne commence pas par `UPDATE STATISTICS` sur toute la base ni par des hints de plan. Commence par identifier la requête, ses paramètres, les estimations et les lectures. Tout index doit être accompagné d'un contrôle des coûts sur les requêtes critiques et sur les écritures.

## 7. Query Store comme mémoire des plans

Query Store peut conserver des textes de requête, plusieurs plans et des statistiques d'exécution dans le temps. Son **état doit être vérifié**, il ne faut pas supposer qu'il collecte déjà des données :

```sql
SELECT actual_state_desc, desired_state_desc
FROM sys.database_query_store_options;
```

La capture peut dépendre de la configuration de la base et des permissions. Nous nous limitons à la consultation ; **activer Query Store ou forcer un plan** relève d'une décision d'exploitation, pas d'un exercice d'initiation.

**Documentation :** [Plans d'exécution réels](https://learn.microsoft.com/fr-fr/sql/relational-databases/performance/display-an-actual-execution-plan?view=sql-server-ver17) et [Query Store](https://learn.microsoft.com/fr-fr/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store?view=sql-server-ver17).

## Ateliers d’application

### Atelier 1 — Contrôler la taille du jeu de test

> [!question]- Atelier 1 — Contrôler la taille du jeu de test
> Après le script 72, vérifie le nombre de produits de test et les bornes de références.

**Résultat attendu :** 2 000 lignes si le script 72 a été lancé sur une table vide.

> [!tip]- Indice pour l'atelier 1
> Utilise `COUNT`, `MIN`, `MAX` uniquement sur `Ex30_ProduitPerf`.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> SELECT COUNT(*) AS N, MIN(CodeProduit) AS Premier, MAX(CodeProduit) AS Dernier
> FROM dbo.Ex30_ProduitPerf;
> ```
>
> **Pourquoi :** La contrainte `UNIQUE` du jeu de test garantit des codes distincts ; les bornes doivent être `PERF-00001` et `PERF-02000`.
>
> **À vérifier :** Ce contrôle révèle si quelqu’un a modifié le bac d’essai.

### Atelier 2 — Mesurer des lectures de recherche

> [!question]- Atelier 2 — Mesurer des lectures de recherche
> Active `SET STATISTICS IO`, cherche `PERF-01234` dans la table de test, puis désactive l’option.

**Résultat attendu :** Une ligne pour ce code ; un relevé de lectures dans Messages SSMS.

> [!tip]- Indice pour l'atelier 2
> `STATISTICS IO` est un réglage de la session, pas une fonction de `SELECT`.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> SET STATISTICS IO ON;
> SELECT CodeProduit, PrixCatalogue FROM dbo.Ex30_ProduitPerf
> WHERE CodeProduit = N'PERF-01234';
> SET STATISTICS IO OFF;
> ```
>
> **Pourquoi :** Le relevé porte sur les pages lues et pas uniquement sur le temps écoulé ; la désactivation évite de contaminer les mesures suivantes.
>
> **À vérifier :** Le prix vient du générateur du script 72.

### Atelier 3 — Repérer les index disponibles

> [!question]- Atelier 3 — Repérer les index disponibles
> Affiche les index du bac d’essai, leur type et leur unicité.

**Résultat attendu :** La clé primaire est visible ; après script 73, l’index supplémentaire est visible aussi.

> [!tip]- Indice pour l'atelier 3
> `sys.indexes` et `OBJECT_ID` permettent de limiter la liste.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> SELECT name, type_desc, is_unique
> FROM sys.indexes
> WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf')
> ORDER BY index_id;
> ```
>
> **Pourquoi :** On interroge les métadonnées de la table exacte, sans confondre les index d’autres objets.
>
> **À vérifier :** La présence d’un index n’atteste pas d’un gain.

### Atelier 4 — Créer un index sur une colonne non indexée

> [!question]- Atelier 4 — Créer un index sur une colonne non indexée
> Vérifie les index existants, puis ajoute, s'il n'existe pas, un index nonclustered sur `PrixCatalogue` incluant `CodeProduit`. Compare la même recherche par intervalle de prix avant puis après la création, grâce au script 73.

**Résultat attendu :** Un index nommé `IX_Ex30_PrixCatalogue` est présent ; les relevés des lectures sont observés dans SSMS, sans garantie d'accélération.

> [!tip]- Indice pour l'atelier 4
> La contrainte `UNIQUE` du script 72 indexe déjà `CodeProduit`. Cherche une colonne qui ne bénéficie pas encore d'un index propre.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> IF NOT EXISTS (SELECT 1 FROM sys.indexes
>    WHERE object_id = OBJECT_ID(N'dbo.Ex30_ProduitPerf')
>      AND name = N'IX_Ex30_PrixCatalogue')
> BEGIN
>     CREATE NONCLUSTERED INDEX IX_Ex30_PrixCatalogue
>     ON dbo.Ex30_ProduitPerf (PrixCatalogue) INCLUDE (CodeProduit);
> END;
> ```
>
> **Pourquoi :** `PrixCatalogue` n'avait pas d'index dédié dans le script 72. L'index peut servir à la recherche par intervalle ; `CodeProduit` est inclus pour permettre de renvoyer cette colonne sans rechercher systématiquement la ligne dans la table.
>
> **À vérifier :** Mesure avant création et après création avec le même intervalle. **Si l'index existe déjà, les deux mesures ne constituent plus une comparaison avant/après** : utilise la table temporaire du kit de recette. Sur 2 000 lignes, un balayage peut rester le meilleur plan.

### Atelier 5 — Comparer deux prédicats équivalents

> [!question]- Atelier 5 — Comparer deux prédicats équivalents
> Écris les deux requêtes qui ciblent les références commençant par `PERF-01`, l’une avec `LIKE`, l’autre avec `LEFT`.

**Résultat attendu :** Les mêmes codes sont sélectionnés ; les plans peuvent différer.

> [!tip]- Indice pour l'atelier 5
> Place l’expression sur la constante ou recherche un préfixe directement avec `LIKE`.

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
> WHERE CodeProduit LIKE N'PERF-01%' ORDER BY CodeProduit;
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
> WHERE LEFT(CodeProduit, 7) = N'PERF-01' ORDER BY CodeProduit;
> ```
>
> **Pourquoi :** La fonction appliquée à la colonne dans la seconde forme limite parfois la possibilité de chercher par clé dans un index ordinaire.
>
> **À vérifier :** Ne conclue pas à une accélération sans comparer lectures et plans.

### Atelier 6 — Observer le plan réel

> [!question]- Atelier 6 — Observer le plan réel
> Affiche le plan réel d’une recherche par code et note l’opérateur d’accès retenu.

**Résultat attendu :** Un plan graphique avec estimations et nombre de lignes réelles ; opérateur variable.

> [!tip]- Indice pour l'atelier 6
> Active `Ctrl+M` dans SSMS avant d’exécuter.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> SELECT CodeProduit, PrixCatalogue
> FROM dbo.Ex30_ProduitPerf
> WHERE CodeProduit = N'PERF-01000';
> ```
>
> **Pourquoi :** Le plan réel montre comment SQL Server a choisi de récupérer ce code sur cette machine à cet instant.
>
> **À vérifier :** Note l’opérateur observé, sans imposer « Index Seek » comme réponse obligatoire.

### Atelier 7 — Examiner le statut de Query Store

> [!question]- Atelier 7 — Examiner le statut de Query Store
> Interroge les options de Query Store pour savoir s’il est actif dans la base.

**Résultat attendu :** Une ligne avec `actual_state_desc` et `desired_state_desc`.

> [!tip]- Indice pour l'atelier 7
> La vue des options est dans `sys`.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> SELECT actual_state_desc, desired_state_desc
> FROM sys.database_query_store_options;
> ```
>
> **Pourquoi :** La configuration est propre à la base ; la consultation ne change pas ses paramètres.
>
> **À vérifier :** Si la vue n’est pas accessible, relève l’erreur de permissions sans activer une option.

### Atelier 8 — Comparer deux stratégies sans promettre un gain

> [!question]- Atelier 8 — Comparer deux stratégies sans promettre un gain
> Mesure avec `STATISTICS IO` une recherche préfixe et une recherche à fonction sur la colonne, et interprète les différences.

**Résultat attendu :** Deux jeux de résultats identiques, deux relevés IO.

> [!tip]- Indice pour l'atelier 8
> Conserve le même préfixe pour isoler l’effet de la forme du prédicat.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> SET STATISTICS IO ON;
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
> WHERE CodeProduit LIKE N'PERF-01%';
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
> WHERE LEFT(CodeProduit, 7) = N'PERF-01';
> SET STATISTICS IO OFF;
> ```
>
> **Pourquoi :** On mesure un comportement réel plutôt que d’affirmer qu’une syntaxe gagne toujours ; l’ordre des plans dépend des statistiques et du volume.
>
> **À vérifier :** Répète plusieurs fois sur une instance de laboratoire pour limiter le bruit de mesure.

## Pour aller plus loin

Passe au [[Étape 22 - Mesurer les recherches du catalogue|jalon 22]]. Les laboratoires associés sont détaillés dans [[Laboratoires professionnels - Temporaire performance droits et exploitation|le guide des scripts 68 à 83]].

- [ ] **Chapitre 30 validé** : démonstrations comprises, huit ateliers réalisés et résultats contrôlés dans SSMS. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire de la partie 5]] · [[01 - Tableau de bord|Progression]]
