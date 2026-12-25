---
title: "Projet 03 — Auditer les relations entre catalogue et commandes"
type: projet
parcours: sql-server-lbd
partie: 2
ordre: 3
obligatoire: false
prerequis: 11
tags: [sql-server, adventureworks2025, projet-facultatif]
---

# Projet de consolidation 03 — Auditer les relations entre catalogue et commandes

**Facultatif — après le chapitre 11.** Ce projet n'entre pas dans le pourcentage obligatoire. Il ne constitue pas un exercice d'administration : toutes les requêtes sont en lecture seule.

## Commande du responsable métier

Ton entreprise souhaite examiner les correspondances entre **produits, sous-catégories et commandes** avant de préparer des tableaux de bord plus avancés. Tu livres un script `Audit_Relations_Commandes.sql` contenant **quatre interrogations**, plus un commentaire critique de cinq à huit lignes pour chacune.

### Les quatre livrables SQL

1. **Cartographie des familles.** Par catégorie (`ProductCategoryID`, `Categorie`), afficher le nombre de références rattachées via les sous-catégories. Trier par effectif décroissant, puis identifiant. Explique précisément quelles fiches sont exclues.
2. **Sous-catégories éventuellement vides.** Conserver **toutes** les sous-catégories avec leur nombre de produits (même zéro). Trier par effectif croissant, puis identifiant. Explique pourquoi `COUNT(*)` n'est pas adapté ici.
3. **Références jamais commandées.** Afficher `ProductID`, `Name` et `ListPrice` des produits sans ligne `SalesOrderDetail`, en utilisant `NOT EXISTS`. Trier par identifiant, ne pas dédupliquer artificiellement.
4. **Au-dessus de la moyenne locale.** Afficher `ProductID`, `Name`, `ProductSubcategoryID`, `ListPrice` des références tarifées dépassant la moyenne tarifaire **de leur propre sous-catégorie**. Trier par sous-catégorie puis prix décroissant, puis identifiant. Explique la différence avec une moyenne générale.

## Tests obligatoires

- Le nombre de produits calculé en 1 ne doit pas dépasser le nombre de fiches de `Production.Product`, dans cette chaîne de relations où chaque produit appartient au plus à une catégorie.
- Le rapport 2 contient **autant de lignes que de sous-catégories**.
- Aucun `ProductID` de la mission 3 ne doit apparaître dans un détail de commande.
- La mission 4 doit se comparer à une moyenne **corrélée** ; pas à une constante copiée ni à une moyenne globale.
- Ne remplis pas les commentaires avec des chiffres imaginés : reporte ceux de ton SSMS et distingue produits, commandes et lignes de commande.

> [!tip]- Indices de construction
> Pour la mission 1, relie `Product`, `ProductSubcategory` et `ProductCategory`, puis `GROUP BY c.ProductCategoryID, c.Name`. Pour la mission 2, commence depuis `ProductSubcategory` avec un `LEFT JOIN` vers `Product` et compte `p.ProductID`. Pour la 3, utilise `NOT EXISTS` et sa corrélation. Pour la 4, réutilise l'`AVG` corrélée du chapitre 11 et les filtres de prix positifs.

> [!success]- Corrigé de référence
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Nombre de produits rattachés à chaque catégorie présente.
> SELECT c.ProductCategoryID, c.Name AS Categorie,
>        COUNT(*) AS NombreProduits
> FROM Production.Product AS p
> INNER JOIN Production.ProductSubcategory AS s
>     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> INNER JOIN Production.ProductCategory AS c
>     ON s.ProductCategoryID = c.ProductCategoryID
> GROUP BY c.ProductCategoryID, c.Name
> ORDER BY NombreProduits DESC, c.ProductCategoryID;
>
> -- 2. Inclure les sous-catégories avec zéro produit.
> SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
>        COUNT(p.ProductID) AS NombreProduits
> FROM Production.ProductSubcategory AS s
> LEFT JOIN Production.Product AS p
>     ON s.ProductSubcategoryID = p.ProductSubcategoryID
> GROUP BY s.ProductSubcategoryID, s.Name
> ORDER BY NombreProduits, s.ProductSubcategoryID;
>
> -- 3. Produits sans ligne de commande.
> SELECT p.ProductID, p.Name, p.ListPrice
> FROM Production.Product AS p
> WHERE NOT EXISTS (
>     SELECT 1 FROM Sales.SalesOrderDetail AS d
>     WHERE d.ProductID = p.ProductID
> )
> ORDER BY p.ProductID;
>
> -- 4. Prix supérieur à la moyenne des produits tarifés du même groupe.
> SELECT p.ProductID, p.Name, p.ProductSubcategoryID, p.ListPrice
> FROM Production.Product AS p
> WHERE p.ProductSubcategoryID IS NOT NULL
>   AND p.ListPrice > 0
>   AND p.ListPrice > (
>       SELECT AVG(q.ListPrice)
>       FROM Production.Product AS q
>       WHERE q.ProductSubcategoryID = p.ProductSubcategoryID
>         AND q.ListPrice > 0
>   )
> ORDER BY p.ProductSubcategoryID, p.ListPrice DESC, p.ProductID;
> ```
>
> **1.** Les jointures internes excluent les produits sans sous-catégorie. **2.** La colonne comptée est une clé du produit, car la sous-catégorie reste présente même sans produit. **3.** `NOT EXISTS` exprime une absence de correspondance, sans élimination accidentelle par `NULL` dans une liste. **4.** La moyenne calculée dépend de la sous-catégorie du produit extérieur, contrairement à un seuil tarifaire global.

- [ ] **Projet 03 validé** : quatre requêtes vérifiées et une interprétation critique rédigée. #suivi-sql-server-lbd

[[Chapitre 11 - Interroger avec des sous-requêtes|← Chapitre 11]] · [[Étape 05 - Auditer les produits commandes et non commandes|Fil rouge]] · [[01 - Tableau de bord|Progression]]
