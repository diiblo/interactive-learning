---
title: "Étape 04 — Cartographier les catégories et produits"
type: jalon
parcours: sql-server-lbd
partie: 2
ordre: 4
obligatoire: true
prerequis: 10
tags: [sql-server, adventureworks2025, fil-rouge, jointures]
---

# Fil rouge — Étape 04 : cartographie des catégories et produits

**Déblocage :** après le **chapitre 10**. Les chapitres 09 et 10 ont montré les relations, `INNER JOIN`, `LEFT JOIN`, `COUNT(colonne)` et les lignes sans correspondance. Cette étape consolide ces connaissances avant les sous-requêtes.

## Situation métier

La responsable du catalogue dispose déjà d'une vitrine, de filtres et d'indicateurs (étapes 01 à 03). Elle veut maintenant **relier les fiches produits à leur sous-catégorie et leur catégorie**, sans faire disparaître les produits non classés. Aucune notion des chapitres 11 et suivants n'est requise.

**Livrable :** un fichier `Etape04_Cartographie_AdventureWorks.sql` avec **quatre requêtes** commentées, puis `Etape04_Interpretation.md` avec un paragraphe de contrôle pour chacune.

## Missions

1. **Référentiel produit–catégorie (interne).** Afficher 30 fiches ayant une sous-catégorie et une catégorie, avec identifiants produit/sous-catégorie/catégorie, noms métier et prix catalogue. Ordonner par identifiant du produit. **Vérifier** qu'aucun nom de catégorie n'est `NULL` dans cette sélection.
2. **Couverture du classement.** Afficher tous les produits avec leur sous-catégorie éventuelle, à raison d'une ligne par produit. Compter les lignes ; le total doit être égal au nombre de fiches de `Production.Product` compte tenu du modèle un-à-un/plusieurs déclaré.
3. **Non-classés.** Afficher les produits sans sous-catégorie correspondante : identifiant, nom, prix catalogue. Comparer leur nombre aux fiches de `Product` dont `ProductSubcategoryID` vaut `NULL` ; expliquer ce qu'un éventuel écart signifierait.
4. **Charge des sous-catégories.** Lister chaque sous-catégorie et le nombre de produits rattachés, même si celui-ci est zéro. Trier par effectif décroissant puis identifiant.

## Recette et interprétation

| Mission | Contrôle de résultat | Conclusion interdite |
|---|---|---|
| 1 | Chaque catégorie provient bien de la troisième table | Un produit référencé est forcément vendu |
| 2 | `COUNT(*)` après jointure égale le nombre de produits | Le nombre de lignes jointes donne automatiquement le stock |
| 3 | L'absence concerne la **liaison**, pas forcément un défaut de saisie | Tous les produits non classés sont des erreurs métier |
| 4 | `COUNT(p.ProductID)` vaut zéro pour une sous-catégorie vide | `COUNT(*)` serait équivalent même si aucun produit n'est trouvé |

> [!tip]- Indices pour démarrer
> La requête 1 utilise **deux `INNER JOIN`**. Pour la 2, utilise `LEFT JOIN` depuis `Product`. Pour la 3, ajoute `WHERE s.ProductSubcategoryID IS NULL` au `LEFT JOIN`. Pour la 4, inverse la table de départ : `ProductSubcategory LEFT JOIN Product`, puis `GROUP BY s.ProductSubcategoryID, s.Name` et `COUNT(p.ProductID)`.

> [!success]- Corrigé complet et justification
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Catalogue rattaché à une catégorie commerciale.
> SELECT TOP (30)
>        p.ProductID, p.Name AS Produit, p.ListPrice,
>        s.ProductSubcategoryID, s.Name AS SousCategorie,
>        c.ProductCategoryID, c.Name AS Categorie
> FROM Production.Product AS p
> INNER JOIN Production.ProductSubcategory AS s
>     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> INNER JOIN Production.ProductCategory AS c
>     ON s.ProductCategoryID = c.ProductCategoryID
> ORDER BY p.ProductID;
>
> -- 2. Une ligne par produit, classé ou non.
> SELECT p.ProductID, p.Name, s.Name AS SousCategorie
> FROM Production.Product AS p
> LEFT JOIN Production.ProductSubcategory AS s
>     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> ORDER BY p.ProductID;
>
> -- 3. Produits sans correspondance.
> SELECT p.ProductID, p.Name, p.ListPrice
> FROM Production.Product AS p
> LEFT JOIN Production.ProductSubcategory AS s
>     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> WHERE s.ProductSubcategoryID IS NULL
> ORDER BY p.ProductID;
>
> -- 4. Nombre réel de produits associés à chaque sous-catégorie.
> SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
>        COUNT(p.ProductID) AS NombreProduits
> FROM Production.ProductSubcategory AS s
> LEFT JOIN Production.Product AS p
>     ON s.ProductSubcategoryID = p.ProductSubcategoryID
> GROUP BY s.ProductSubcategoryID, s.Name
> ORDER BY NombreProduits DESC, s.ProductSubcategoryID;
> ```
>
> **1.** La catégorie est récupérée via la sous-catégorie ; la sélection interne ignore les produits non classés. **2.** La table gauche est `Product` ; vérifier sa cardinalité est indispensable. **3.** Le filtre cherche une ligne de catégorie **absente** côté droit. **4.** Compter `p.ProductID` plutôt que `*` évite de compter comme produit la ligne conservée pour une sous-catégorie vide.

## Remise

Dépose les deux fichiers de livrable dans ton dossier de travail. Dans ton commentaire, indique les **valeurs réellement observées** dans SSMS et précise que ce travail n'utilise pas encore de données de vente.

- [ ] **Étape 04 validée** : quatre requêtes expliquées et quatre contrôles effectués. #suivi-sql-server-lbd

[[Chapitre 10 - Conserver les lignes sans correspondance|← Chapitre 10]] · [[Chapitre 11 - Interroger avec des sous-requêtes|Suite →]] · [[01 - Tableau de bord|Progression]]
