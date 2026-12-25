---
title: "Étape 07 — Construire un rapport commercial en plusieurs étapes"
type: jalon
parcours: sql-server-lbd
partie: 2
ordre: 7
obligatoire: true
prerequis: 14
tags: [sql-server, adventureworks2025, fil-rouge]
---

# Étape 07 — Construire un rapport commercial en plusieurs étapes

> [!info] Navigation
> [[Chapitre 14 - Structurer les requêtes avec les CTE|Chapitre 14]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 15 - Analyser avec les fonctions de fenêtre|Chapitre suivant →]]

**À démarrer après le chapitre 14.** La responsable souhaite un petit rapport de commandes permettant de distinguer **références distinctes**, **quantités** et **commandes**. L'enjeu est de conserver la bonne granularité et de rendre les étapes SQL visibles.

## Livrables

Un fichier `Etape07_Rapport_Commandes.sql` contenant quatre requêtes et une page `Etape07_Interpretation.md` avec les contrôles effectués. Tout repose sur la sauvegarde `AdventureWorks2025` OLTP **en lecture seule**.

## Missions

1. **Résumer les détails.** Construire une CTE `StatsCommande` avec `SalesOrderID`, `COUNT(DISTINCT ProductID)` sous le nom `ReferencesDistinctes` et `SUM(OrderQty)` sous le nom `QuantiteUnites` : **une ligne par commande**.
2. **Enrichir par les entêtes.** Joindre `StatsCommande` à `SalesOrderHeader`, afficher `SalesOrderID`, `OrderDate`, `ReferencesDistinctes`, `QuantiteUnites` et classer les 20 premières commandes par identifiant.
3. **Classer les volumes.** Ajouter un `CASE` sur la quantité : `Volume élevé` si `QuantiteUnites >= 10`, `Volume courant` sinon. Utilise **deux CTE**, la première pour l'agrégation, la deuxième pour la classification.
4. **Rapport consolidé.** Depuis la deuxième CTE, regrouper par `ClasseVolume` et compter les **commandes** de chaque classe. Vérifier que la somme des effectifs donne le nombre de commandes **ayant au moins un détail**.

## Tests de réception

- La CTE de la mission 1 ne contient **aucun doublon de `SalesOrderID`**.
- Pour chaque ligne, `QuantiteUnites >= ReferencesDistinctes` si les quantités de lignes de commande sont positives.
- Chaque commande appartient exactement à une classe de volume ; aucune ligne classée `Volume élevé` ne possède une quantité inférieure à 10.
- Le total de la mission 4 égale `COUNT(DISTINCT SalesOrderID)` dans `Sales.SalesOrderDetail`. **Ne le compare pas aveuglément au nombre d'entêtes** si des commandes sans détail étaient possibles.
- Les indicateurs de quantités et de références ne doivent jamais être nommés « chiffre d'affaires ».

> [!tip]- Indices
> La première CTE calcule la quantité et les références par `SalesOrderID`. La deuxième applique `CASE` aux résultats **déjà agrégés**. La requête finale groupe les classes et compte les lignes de la deuxième CTE. Pour la mission 2, la jointure à l'entête apporte `OrderDate`, absente du détail.

> [!success]- Corrigé commenté
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Statistiques par commande.
> ;WITH StatsCommande AS (
>     SELECT SalesOrderID,
>            COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
>            SUM(OrderQty) AS QuantiteUnites
>     FROM Sales.SalesOrderDetail
>     GROUP BY SalesOrderID
> )
> SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites
> FROM StatsCommande
> ORDER BY SalesOrderID;
>
> -- 2. Date de la commande.
> ;WITH StatsCommande AS (
>     SELECT SalesOrderID,
>            COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
>            SUM(OrderQty) AS QuantiteUnites
>     FROM Sales.SalesOrderDetail
>     GROUP BY SalesOrderID
> )
> SELECT TOP (20) h.SalesOrderID, h.OrderDate,
>        s.ReferencesDistinctes, s.QuantiteUnites
> FROM Sales.SalesOrderHeader AS h
> INNER JOIN StatsCommande AS s ON s.SalesOrderID = h.SalesOrderID
> ORDER BY h.SalesOrderID;
>
> -- 3. Agregation puis etiquetage.
> ;WITH StatsCommande AS (
>     SELECT SalesOrderID,
>            COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
>            SUM(OrderQty) AS QuantiteUnites
>     FROM Sales.SalesOrderDetail
>     GROUP BY SalesOrderID
> ),
> CommandesClassees AS (
>     SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites,
>            CASE WHEN QuantiteUnites >= 10 THEN N'Volume élevé'
>                 ELSE N'Volume courant' END AS ClasseVolume
>     FROM StatsCommande
> )
> SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites, ClasseVolume
> FROM CommandesClassees
> ORDER BY SalesOrderID;
>
> -- 4. Regroupement des commandes par classe.
> ;WITH StatsCommande AS (
>     SELECT SalesOrderID, SUM(OrderQty) AS QuantiteUnites
>     FROM Sales.SalesOrderDetail
>     GROUP BY SalesOrderID
> ),
> CommandesClassees AS (
>     SELECT SalesOrderID,
>            CASE WHEN QuantiteUnites >= 10 THEN N'Volume élevé'
>                 ELSE N'Volume courant' END AS ClasseVolume
>     FROM StatsCommande
> )
> SELECT ClasseVolume, COUNT(*) AS NombreCommandes
> FROM CommandesClassees
> GROUP BY ClasseVolume
> ORDER BY ClasseVolume;
>
> -- Comparaison : toutes les commandes qui ont au moins un détail.
> SELECT COUNT(DISTINCT SalesOrderID) AS CommandesAvecDetails
> FROM Sales.SalesOrderDetail;
> ```
>
> **1.** Les détails deviennent une seule ligne par commande. **2.** La jointure `SalesOrderHeader` fournit la date sans modifier la granularité. **3.** `CASE` classifie une **quantité totale**, pas une ligne de commande prise isolément. **4.** `COUNT(*)` est correct : dans `CommandesClassees`, une ligne représente déjà une **commande**, résultat de l'agrégation préalable. La dernière requête sert de contrôle indépendant.

## Note d'analyse demandée

Explique pourquoi `SUM(OrderQty)` et `COUNT(DISTINCT ProductID)` ne désignent pas la même information ; pourquoi l'agrégation doit précéder la classification ; ce que l'on ferait pour inclure des entêtes sans détail (en revoyant la jointure et les valeurs manquantes).

- [ ] **Étape 07 validée** : requêtes vérifiées, classifications cohérentes et conclusions sans confusion d'indicateurs. #suivi-sql-server-lbd

[[Chapitre 14 - Structurer les requêtes avec les CTE|← Chapitre 14]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 15 - Analyser avec les fonctions de fenêtre|Chapitre suivant →]]
