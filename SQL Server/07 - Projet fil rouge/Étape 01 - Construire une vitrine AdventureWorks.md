---
title: "Étape 01 — Construire une vitrine AdventureWorks"
type: jalon
parcours: sql-server-lbd
partie: 1
ordre: 1
obligatoire: true
prerequis: 3
tags: [sql-server, adventureworks2025, projet-fil-rouge]
---

# Fil rouge — Étape 01 : construire une vitrine AdventureWorks

**Scénario :** tu rejoins une équipe qui prépare un futur outil interne de consultation des produits. Ta responsable veut trois extractions simples de la **base officielle AdventureWorks2025**, et non des données fictives créées pour le cours.

> [!info] Déblocage
> À réaliser après les [[Chapitre 01 - Découvrir SQL Server et installer AdventureWorks2025|chapitres 01]], [[Chapitre 02 - Lire des données avec SELECT|02]] et [[Chapitre 03 - Trier et limiter les résultats|03]]. Aucune jointure, `WHERE`, agrégation ou écriture n'est autorisée pour cette première étape.

## Livrable attendu

Prépare un fichier `Vitrine_AdventureWorks_Etape01.sql` contenant **trois requêtes indépendantes**, chacune précédée d'un commentaire métier :

1. **Catalogue lisible :** identifiant, référence, nom et prix catalogue de tous les produits, renommés `Identifiant`, `Reference`, `Produit`, `PrixCatalogue`. Afficher le prix **décroissant**, puis départager par `ProductID` **croissant**.
2. **Palette des produits :** une liste des couleurs distinctes de `Production.Product`, classée par couleur croissante. Une éventuelle valeur `NULL` doit rester visible : **ne pas la filtrer** (la gestion des filtres sera enseignée plus tard).
3. **Répertoire d'accueil :** les **dix premiers** contacts de `Person.Person` suivant `BusinessEntityID` croissant ; montrer `BusinessEntityID`, `FirstName`, `LastName` avec des alias explicites.

Pour chaque requête, ajoute après son exécution une courte note dans ton compte rendu : colonnes obtenues, nombre de lignes observé, rôle du tri et absence de modification de données.

## Critères de réussite

- Les trois requêtes commencent dans `AdventureWorks2025` et utilisent exclusivement `SELECT`.
- Le catalogue contient **quatre colonnes** ; le prix ne remonte jamais d'une ligne à l'autre ; les égalités sont ordonnées par identifiant.
- La palette contient **une seule colonne** et aucune couleur répétée.
- Le répertoire contient **au plus dix lignes**, triées par identifiant croissant.
- Aucun `WHERE`, `JOIN`, `GROUP BY`, `UPDATE`, `INSERT` ou `DELETE` n'est nécessaire.

> [!tip]- Indices facultatifs
> Pour le catalogue, `AS` sert à nommer les en-têtes et `ORDER BY ListPrice DESC, ProductID ASC` définit l'ordre. Pour la palette, `SELECT DISTINCT Color` suffit. Pour le répertoire, `TOP (10)` doit apparaître après `SELECT`.

> [!success]- Corrigé intégral expliqué
> ```sql
> USE [AdventureWorks2025];
>
> -- Mission 1 : catalogue tarifaire stable.
> SELECT ProductID AS Identifiant,
>        ProductNumber AS Reference,
>        Name AS Produit,
>        ListPrice AS PrixCatalogue
> FROM Production.Product
> ORDER BY ListPrice DESC, ProductID ASC;
>
> -- Mission 2 : valeurs distinctes du champ couleur.
> SELECT DISTINCT Color AS Couleur
> FROM Production.Product
> ORDER BY Couleur ASC;
>
> -- Mission 3 : premiers contacts dans l'ordre des identifiants.
> SELECT TOP (10) BusinessEntityID AS Identifiant,
>        FirstName AS Prenom,
>        LastName AS Nom
> FROM Person.Person
> ORDER BY BusinessEntityID ASC;
> ```
>
> **Pourquoi ces trois requêtes répondent au besoin :** la première utilise une projection explicite et un tri complet ; la deuxième déduplique une seule valeur sans supprimer les données ; la troisième combine une limite de sortie avec un ordre déterministe. Toutes les opérations restent en lecture seule. Le nombre de lignes exact des deux premières dépend de la base restaurée et doit être relevé dans SSMS, pas inventé.

## Auto-évaluation et réutilisation

Cette vitrine constitue la **version 1** du fil rouge. Conserve tes trois requêtes : après les chapitres sur `WHERE`, tu ajouteras des recherches ciblées ; après les jointures, tu pourras relier produits, sous-catégories et commandes.

- [x] **Étape 01 validée** : trois requêtes fonctionnelles, observations consignées et corrigé compris. #suivi-sql-server-lbd ✅ 2026-11-19

[[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]]
