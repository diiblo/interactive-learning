---
title: "Étape 05 — Auditer les produits commandés et non commandés"
type: jalon
parcours: sql-server-lbd
partie: 2
ordre: 5
obligatoire: true
prerequis: 11
tags: [sql-server, adventureworks2025, fil-rouge, sous-requetes]
---

# Fil rouge — Étape 05 : audit des produits présents ou absents des commandes

**Déblocage :** après le **chapitre 11**. Tu sais maintenant joindre des tables et tester une existence avec `EXISTS` ou `NOT EXISTS`.

## Situation métier

La responsable commerciale ne souhaite plus seulement consulter le catalogue. Elle veut déterminer quelles fiches apparaissent dans des **lignes de commande** et lesquelles n'y apparaissent pas. Il faut rendre les conclusions **exactes** : aucune ligne dans `Sales.SalesOrderDetail` ne prouve pas à elle seule qu'un produit n'a jamais été proposé, qu'il est indisponible ou qu'il pose un problème.

**Livrables :** `Etape05_Audit_Commandes.sql` avec **cinq requêtes**, et `Etape05_Interpretation.md` justifiant les écarts et les limites.

## Missions

1. **Commandés :** lister les produits avec au moins une ligne de détail, avec `ProductID`, `Name`, `ListPrice` ; utiliser `EXISTS` et trier par identifiant.
2. **Non commandés :** lister les produits sans ligne de détail correspondante en utilisant `NOT EXISTS` ; même colonnes et ordre.
3. **Complétude :** produire trois valeurs dans **trois requêtes séparées** : produits avec ligne, produits sans ligne, total de fiches. Vérifier que les deux premiers comptages additionnés donnent le troisième.
4. **Correspondance des méthodes :** rechercher les produits sans détail avec un `LEFT JOIN ... IS NULL`. Comparer leurs identifiants avec la mission 2.
5. **Prix au-dessus de la moyenne globale :** afficher les produits de prix catalogue supérieur à la moyenne des prix strictement positifs, avec `ProductID`, `Name` et `ListPrice`. Il s'agit **d'une analyse tarifaire**, pas d'un rapport de ventes.

## Tests de réception

- Les missions 1 et 2 forment une partition exhaustive des **fiches produits**.
- Chaque `ProductID` est unique dans les résultats des missions 1, 2 et 4.
- Les missions 2 et 4 retournent les **mêmes identifiants**.
- Aucune ligne de la mission 5 ne possède un tarif inférieur ou égal à la moyenne calculée.
- Aucun code n'utilise `CREATE`, `INSERT`, `UPDATE`, `DELETE`, ni n'altère AdventureWorks2025.

> [!tip]- Indices
> Les missions 1 et 2 utilisent la **même corrélation** `d.ProductID = p.ProductID`, inversée par `NOT`. La mission 3 remplace les colonnes individuelles par `COUNT(*)`. La mission 4 utilise `LEFT JOIN Sales.SalesOrderDetail AS d` puis `WHERE d.SalesOrderDetailID IS NULL`. La mission 5 emploie `AVG` dans une sous-requête scalaire.

> [!success]- Solution commentée
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Présence dans au moins un détail de commande.
> SELECT p.ProductID, p.Name, p.ListPrice
> FROM Production.Product AS p
> WHERE EXISTS (
>     SELECT 1 FROM Sales.SalesOrderDetail AS d
>     WHERE d.ProductID = p.ProductID
> )
> ORDER BY p.ProductID;
>
> -- 2. Absence de détail.
> SELECT p.ProductID, p.Name, p.ListPrice
> FROM Production.Product AS p
> WHERE NOT EXISTS (
>     SELECT 1 FROM Sales.SalesOrderDetail AS d
>     WHERE d.ProductID = p.ProductID
> )
> ORDER BY p.ProductID;
>
> -- 3a. Nombre de produits associés à au moins un détail.
> SELECT COUNT(*) AS AvecCommande
> FROM Production.Product AS p
> WHERE EXISTS (
>     SELECT 1 FROM Sales.SalesOrderDetail AS d
>     WHERE d.ProductID = p.ProductID
> );
>
> -- 3b. Nombre sans détail.
> SELECT COUNT(*) AS SansCommande
> FROM Production.Product AS p
> WHERE NOT EXISTS (
>     SELECT 1 FROM Sales.SalesOrderDetail AS d
>     WHERE d.ProductID = p.ProductID
> );
>
> -- 3c. Nombre de fiches produits.
> SELECT COUNT(*) AS TotalCatalogue
> FROM Production.Product;
>
> -- 4. Autre forme du contrôle d'absence.
> SELECT p.ProductID, p.Name, p.ListPrice
> FROM Production.Product AS p
> LEFT JOIN Sales.SalesOrderDetail AS d
>     ON p.ProductID = d.ProductID
> WHERE d.SalesOrderDetailID IS NULL
> ORDER BY p.ProductID;
>
> -- 5. Prix au-dessus de la moyenne des références tarifées.
> SELECT p.ProductID, p.Name, p.ListPrice
> FROM Production.Product AS p
> WHERE p.ListPrice > (
>     SELECT AVG(q.ListPrice)
>     FROM Production.Product AS q
>     WHERE q.ListPrice > 0
> )
> ORDER BY p.ListPrice DESC, p.ProductID;
> ```
>
> **1 et 2 :** la sous-requête vérifie la présence d'au moins un détail pour **le produit extérieur**, donc elle ne duplique pas les fiches. **3 :** `EXISTS` et `NOT EXISTS` couvrent tous les cas : comparer leur somme au total. **4 :** la clé `d.SalesOrderDetailID` est non nullable quand un détail existe ; sa valeur `NULL` après jointure externe indique qu'aucune correspondance n'a été trouvée. **5 :** la sous-requête `AVG` calcule un seuil global des produits tarifés, indépendant des commandes.

## Note de synthèse attendue

Pour chaque mission, explique : *quelle table décrit réellement le fait observé ?* et *ce que tu ne peux pas conclure*. À ce stade, une « présence dans une ligne de commande » ne calcule ni quantité totale, ni marge, ni chiffre d'affaires : il faudra ensuite agréger les détails et tenir compte des règles métier.

- [ ] **Étape 05 validée** : présence, absence et cohérence vérifiées dans SSMS. #suivi-sql-server-lbd

[[Chapitre 11 - Interroger avec des sous-requêtes|← Chapitre 11]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Après validation :** [[Chapitre 12 - Combiner les résultats avec UNION INTERSECT et EXCEPT|Chapitre 12 — Combiner les résultats]].
