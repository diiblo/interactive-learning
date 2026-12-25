---
title: "Projet 01 — Auditer le catalogue AdventureWorks"
type: projet
parcours: sql-server-lbd
partie: 1
ordre: 1
obligatoire: false
prerequis: 6
tags: [sql-server, adventureworks2025, projet-facultatif]
---

# Projet facultatif 01 — Auditer le catalogue AdventureWorks

**Mission :** un responsable qualité souhaite détecter des lignes à examiner **sans les corriger ni modifier la base**. Tu produis un fichier `.sql` accompagné d'une courte note d'audit.

**Déblocage :** après le chapitre 06. Ce projet est facultatif et **ne diminue pas le pourcentage obligatoire** du tableau de bord si tu ne le réalises pas.

## Livrables et données autorisées

Fichier `Audit_Catalogue_AdventureWorks.sql` : quatre consultations sur `Production.Product` et `Person.Person`. Utilise les seules constructions déjà vues (`SELECT`, `WHERE`, `AND`, `OR`, `NOT`, `IN`, `BETWEEN`, `LIKE`, `IS NULL`, `TOP`, `ORDER BY`). Ne touche à aucune donnée.

1. **Produits sans couleur :** `ProductID`, `Name`, `Color`, `ListPrice`, triés par `ProductID` croissant. Une couleur manquante n'est pas nécessairement une erreur : le compte rendu doit le préciser.
2. **Produits à faible tarif catalogué :** `ProductID`, `Name`, `ListPrice` pour les prix entre **0 et 100 inclus**, classement par prix puis identifiant croissants. C'est un indicateur de contrôle, pas une preuve d'anomalie.
3. **Noms à motif Road, prix positif :** les **20 premiers** produits dont `Name` **contient** `Road` et dont `ListPrice` est strictement positif. Colonnes : `ProductID`, `Name`, `ListPrice` ; prix décroissant puis identifiant croissant. Faire attention au `%` **des deux côtés** de `Road`.
4. **Répertoire des noms commençant par A ou B :** les **15 premières** personnes dont `LastName` commence par `A` **ou** `B` ; colonnes `BusinessEntityID`, `FirstName`, `LastName` ; ordre par `LastName` puis `BusinessEntityID` croissants.

## Recette

Dans un court document d'une dizaine de lignes, pour chaque recherche, précise : (a) le critère utilisé, (b) le nombre réel de lignes retournées, (c) si une sortie vide serait possible sans invalider la requête, (d) ce que l'on **ne peut pas conclure** uniquement à partir des colonnes consultées.

> [!tip]- Pistes facultatives
> Pour la troisième recherche, un préfixe `'Road%'` est **insuffisant** : il ne couvre pas un nom contenant `Road` au milieu. Pour la quatrième, réutilise deux tests `LIKE` joints par `OR`. Pour les prix entre 0 et 100, `BETWEEN` inclut les deux limites.

> [!success]- Corrigé SQL avec explications
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Valeurs de couleur absentes.
> SELECT ProductID, Name, Color, ListPrice
> FROM Production.Product
> WHERE Color IS NULL
> ORDER BY ProductID ASC;
>
> -- 2. Tranche de prix à contrôler.
> SELECT ProductID, Name, ListPrice
> FROM Production.Product
> WHERE ListPrice BETWEEN 0 AND 100
> ORDER BY ListPrice ASC, ProductID ASC;
>
> -- 3. Road présent n'importe où dans le nom, tarif positif.
> SELECT TOP (20) ProductID, Name, ListPrice
> FROM Production.Product
> WHERE Name LIKE '%Road%'
>   AND ListPrice > 0
> ORDER BY ListPrice DESC, ProductID ASC;
>
> -- 4. Deux préfixes possibles dans un nom de famille.
> SELECT TOP (15) BusinessEntityID, FirstName, LastName
> FROM Person.Person
> WHERE LastName LIKE 'A%' OR LastName LIKE 'B%'
> ORDER BY LastName ASC, BusinessEntityID ASC;
> ```
>
> **Interprétation :** `IS NULL` signale une valeur absente sans démontrer qu'elle devrait être remplie. `BETWEEN` conserve les bornes 0 et 100. Les deux `%` de `'%Road%'` autorisent un texte avant **et** après le fragment. Les deux conditions `LIKE` de l'annuaire sont reliées par `OR`, car un seul préfixe suffit. Les tris secondaires par identifiant évitent les classements ambigus pour les listes limitées.

## Pour aller plus loin (sans nouveau SQL)

Présente tes résultats dans une note Markdown avec quatre paragraphes « constat → limite → action proposée ». Une action proposée peut être « vérifier la politique de saisie des couleurs », mais pas « supprimer les produits sans couleur ». Les premières leçons ne permettent pas de juger de leur pertinence commerciale.

- [ ] **Projet 01 validé** : quatre consultations réalisées et interprétation nuancée, facultatif. #suivi-sql-server-lbd

[[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]]
