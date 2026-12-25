---
title: "Projet 04 — Construire une revue commerciale reproductible"
type: projet
parcours: sql-server-lbd
partie: 2
ordre: 4
obligatoire: false
prerequis: 14
tags: [sql-server, adventureworks2025, projet-facultatif]
---

# Projet de consolidation 04 — Construire une revue commerciale reproductible

**Facultatif, après le chapitre 14.** Ce projet consolide les opérations ensemblistes, `CASE`, les agrégats, les jointures et les CTE ; son résultat ne change pas le pourcentage obligatoire.

## Contexte et travail attendu

Tu interviens auprès d'une direction commerciale qui souhaite un script SQL lisible par une autre personne de l'équipe. Il doit répondre à **quatre questions indépendantes** et inclure une note courte distinguant faits observés, hypothèses et limites.

**Livrables :** `Projet04_Revue.sql` (quatre sections commentées), `Projet04_CompteRendu.md` (une dizaine de lignes par question, tes chiffres observés dans SSMS). Ne crée ni table ni procédure ; tu travailleras exclusivement sur `AdventureWorks2025` OLTP.

1. **Catalogue coloré avec prix.** Trouver les `ProductID` présents à la fois parmi les produits avec `Color IS NOT NULL` et les produits de `ListPrice > 0`, en utilisant `INTERSECT`. Expliquer la différence avec `WHERE Color IS NOT NULL AND ListPrice > 0`.
2. **Commandes en ligne hors grandes commandes.** Trouver, avec `EXCEPT`, les `SalesOrderID` pour lesquels `OnlineOrderFlag = 1` mais `TotalDue` n'est **pas strictement supérieur à 1000**. Expliquer l'orientation de la différence.
3. **Répartition des produits par prix.** Classer l'ensemble du catalogue avec `CASE` : `Sans prix` lorsque `ListPrice = 0`, `Tarif positif` si `ListPrice > 0`, `Autre ou absent` sinon. Utiliser une CTE pour compter les fiches par classe **sans recopier le `CASE`** dans `GROUP BY`.
4. **Commandes multi-références.** Agréger les détails par commande avec une CTE ; conserver les commandes ayant au moins **3 références distinctes** ; afficher `SalesOrderID`, `ReferencesDistinctes` et `QuantiteUnites` ; trier par nombre de références décroissant puis identifiant.

## Tests de conformité

- Les comparaisons ensemblistes portent sur des **identifiants de même type**, dans la même position.
- Le sens du `EXCEPT` de la mission 2 correspond à la formulation métier.
- La somme des effectifs de la mission 3 est égale à `COUNT(*)` de `Production.Product`, y compris les prix atypiques ou absents.
- La mission 4 présente une ligne par commande et chaque ligne a au moins trois références différentes.
- Les résultats sont triés lorsque la consigne l'exige, et aucun chiffre n'est annoncé sans exécution dans SSMS.

> [!tip]- Indices
> - Mission 1 : les deux branches projettent uniquement `ProductID`.
> - Mission 2 : place les commandes en ligne **à gauche** de `EXCEPT`.
> - Mission 3 : `;WITH Segments AS (SELECT CASE ... END AS Segment FROM Production.Product) SELECT Segment, COUNT(*) ... GROUP BY Segment`.
> - Mission 4 : `COUNT(DISTINCT ProductID)` et `SUM(OrderQty)` dans la CTE ; applique `WHERE ReferencesDistinctes >= 3` dans la requête finale.

> [!success]- Corrigé de référence expliqué
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Critères communs, comparaison de clés.
> SELECT ProductID FROM Production.Product WHERE Color IS NOT NULL
> INTERSECT
> SELECT ProductID FROM Production.Product WHERE ListPrice > 0
> ORDER BY ProductID;
>
> -- 2. En ligne, sans appartenir à la classe des grosses commandes.
> SELECT SalesOrderID FROM Sales.SalesOrderHeader WHERE OnlineOrderFlag = 1
> EXCEPT
> SELECT SalesOrderID FROM Sales.SalesOrderHeader WHERE TotalDue > 1000
> ORDER BY SalesOrderID;
>
> -- 3. Étiqueter puis agréger.
> ;WITH Segments AS (
>     SELECT CASE
>                WHEN ListPrice = 0 THEN N'Sans prix'
>                WHEN ListPrice > 0 THEN N'Tarif positif'
>                ELSE N'Autre ou absent'
>            END AS Segment
>     FROM Production.Product
> )
> SELECT Segment, COUNT(*) AS NombreProduits
> FROM Segments
> GROUP BY Segment
> ORDER BY Segment;
>
> -- 4. Grouper avant de filtrer les quantités/références.
> ;WITH Quantites AS (
>     SELECT SalesOrderID,
>            COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
>            SUM(OrderQty) AS QuantiteUnites
>     FROM Sales.SalesOrderDetail
>     GROUP BY SalesOrderID
> )
> SELECT SalesOrderID, ReferencesDistinctes, QuantiteUnites
> FROM Quantites
> WHERE ReferencesDistinctes >= 3
> ORDER BY ReferencesDistinctes DESC, SalesOrderID;
> ```
>
> **1 :** `INTERSECT` garde la même clé trouvée dans deux sélections ; le filtre `AND` sur la même table serait équivalent. **2 :** le `EXCEPT` ne renvoie que des commandes de la population en ligne qui n'appartiennent pas à celle des grands totaux. **3 :** tous les produits ont exactement une étiquette, donc la somme des effectifs est le total du catalogue. **4 :** la CTE garantit une ligne par commande ; l'agrégat `COUNT(DISTINCT ProductID)` mesure des références, contrairement à `SUM(OrderQty)` qui mesure des unités.

- [ ] **Projet 04 validé** : quatre requêtes exécutées, tests documentés, rapport interprétable par un tiers. #suivi-sql-server-lbd

[[Chapitre 14 - Structurer les requêtes avec les CTE|← Chapitre 14]] · [[Étape 07 - Construire un rapport commercial en plusieurs étapes|Fil rouge]] · [[01 - Tableau de bord|Progression]]
