---
title: "Étape 06 — Comparer les populations commerciales"
type: jalon
parcours: sql-server-lbd
partie: 2
ordre: 6
obligatoire: true
prerequis: 13
tags: [sql-server, adventureworks2025, fil-rouge]
---

# Étape 06 — Comparer les populations commerciales

> [!info] Navigation
> [[Chapitre 12 - Combiner les résultats avec UNION INTERSECT et EXCEPT|Chapitre 12]] · [[Chapitre 13 - Classer les données avec CASE|Chapitre 13]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]]

**À démarrer après le chapitre 13.** Les étapes 01 à 05 du fil rouge ont construit une vitrine, un moteur de recherche et une analyse des produits associés aux commandes. Ici, tu vas **comparer des populations** et **attribuer des étiquettes** aux commandes existantes.

## Commande de la direction commerciale

La responsable souhaite deux tableaux : quelles commandes sont **en ligne et importantes**, et quelles catégories de commandes figurent dans la base. Les critères retenus sont ceux de l'exercice, **pas des règles officielles de l'entreprise**.

Tu dois livrer **deux fichiers** : `Etape06_Comparaison.sql` (quatre requêtes dans l'ordre) et `Etape06_Notes.md` (conclusions et contrôles, avec tes propres chiffres observés dans SSMS). Aucun tableau n'est à créer ni modifier.

## Missions à réaliser

1. **Deux populations de commandes.** Sélectionner les `SalesOrderID` des commandes en ligne (`OnlineOrderFlag = 1`) et ceux des commandes de `TotalDue > 1000`. Utiliser `UNION`, trier par identifiant. Une commande répondant aux deux critères n'apparaît qu'une fois.
2. **Population commune.** Garder les commandes satisfaisant **simultanément** les deux critères avec `INTERSECT`. Comparer avec un filtre `WHERE ... AND ...`.
3. **En ligne mais non importantes.** Utiliser `EXCEPT` : commandes en ligne qui ne dépassent pas `1000`. Attention au sens du `EXCEPT` ; il ne s'agit pas de « toutes les commandes non importantes ».
4. **Tableau de segmentation.** Dans **une seule requête sur `SalesOrderHeader`**, afficher `SalesOrderID`, `TotalDue` et `Importance`, attribuée avec `CASE` : `Importante` si `TotalDue > 1000`, `Ordinaire` sinon. Trier par identifiant, limiter à 20 lignes.

## Réception et limites d'interprétation

- La mission 2 ne contient que des identifiants également présents dans la mission 1.
- Les résultats des missions 2 et 3 sont **disjoints** : une commande en ligne ne peut pas avoir à la fois `TotalDue > 1000` et `TotalDue <= 1000` ; documente le cas `NULL` s'il était possible.
- Une commande **en ligne** appartient à exactement l'une des populations des missions 2 et 3 si `TotalDue` est toujours renseigné. Vérifie cette hypothèse avant d'affirmer l'égalité des comptes.
- Aucun identifiant répété à l'intérieur d'un résultat ensembliste ; pas de `DISTINCT` ajouté pour masquer une erreur de colonnes.
- `TotalDue` est une valeur d'entête de commande ; la segmentation ne calcule pas de **profit** et ne déduit pas un canal de vente physique précis.

> [!tip]- Indices
> - Pour la mission 1, les deux `SELECT` ont une seule colonne `SalesOrderID`, mais des filtres différents.
> - Pour la mission 2, remplace `UNION` par `INTERSECT`.
> - Pour la mission 3, place **les commandes en ligne à gauche** de `EXCEPT`.
> - Pour la mission 4, `CASE WHEN TotalDue > 1000 THEN ... ELSE ... END` suffit ; pas de jointure.

> [!success]- Corrigé commenté
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Appartenir à l'une ou l'autre population.
> SELECT SalesOrderID FROM Sales.SalesOrderHeader
> WHERE OnlineOrderFlag = 1
> UNION
> SELECT SalesOrderID FROM Sales.SalesOrderHeader
> WHERE TotalDue > 1000
> ORDER BY SalesOrderID;
>
> -- 2. Appartenir aux deux populations.
> SELECT SalesOrderID FROM Sales.SalesOrderHeader
> WHERE OnlineOrderFlag = 1
> INTERSECT
> SELECT SalesOrderID FROM Sales.SalesOrderHeader
> WHERE TotalDue > 1000
> ORDER BY SalesOrderID;
>
> -- 3. En ligne mais pas de TotalDue > 1000.
> SELECT SalesOrderID FROM Sales.SalesOrderHeader
> WHERE OnlineOrderFlag = 1
> EXCEPT
> SELECT SalesOrderID FROM Sales.SalesOrderHeader
> WHERE TotalDue > 1000
> ORDER BY SalesOrderID;
>
> -- 4. Etiquetage, sans exclusion de commandes.
> SELECT TOP (20) SalesOrderID, TotalDue,
>        CASE WHEN TotalDue > 1000 THEN N'Importante'
>             ELSE N'Ordinaire' END AS Importance
> FROM Sales.SalesOrderHeader
> ORDER BY SalesOrderID;
> ```
>
> **1.** Le « ou » de `UNION` comprend aussi les commandes présentes dans les deux listes. **2.** L'intersection sélectionne leur partie commune sans dupliquer les identifiants. **3.** La différence est orientée de la première population vers la seconde, donc elle conserve les commandes en ligne qui ne dépassent pas le seuil. **4.** `CASE` garde toutes les lignes et attribue un libellé. Si `TotalDue` pouvait être `NULL`, il faudrait le classer explicitement : `ELSE Ordinaire` inclut ici ce cas.

## Écriture de la note de synthèse

Explique, en cinq à dix lignes : (a) pourquoi la mission 3 n'est pas l'inverse de la mission 2 pour **toutes** les commandes ; (b) pourquoi `UNION ALL` aurait dédoublé **moins** de commandes ; (c) comment vérifier que les critères sont bien appliqués avant d'interpréter les chiffres.

- [ ] **Étape 06 validée** : quatre requêtes exécutées, populations comparées, note de synthèse relue. #suivi-sql-server-lbd

[[Chapitre 13 - Classer les données avec CASE|← Chapitre 13]] · [[Chapitre 14 - Structurer les requêtes avec les CTE|Chapitre 14 suivant]] · [[01 - Tableau de bord|Progression]]
