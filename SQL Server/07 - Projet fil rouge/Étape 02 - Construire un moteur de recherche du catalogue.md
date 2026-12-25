---
title: "Fil rouge — Étape 02 : moteur de recherche AdventureWorks"
type: jalon
parcours: sql-server-lbd
partie: 1
ordre: 2
obligatoire: true
prerequis: 6
tags: [sql-server, adventureworks2025, projet-fil-rouge]
---

# Fil rouge — Étape 02 : construire un moteur de recherche du catalogue

**Contexte professionnel :** la vitrine développée à l'[[Étape 01 - Construire une vitrine AdventureWorks|étape 01]] affichait des listes de produits sans sélection ciblée. L'équipe commerciale veut maintenant des **filtres prédéfinis**, qu'elle pourra utiliser avant de développer une interface graphique.

> [!info] Déblocage et périmètre
> À réaliser **après les chapitres 04, 05 et 06**. Tu peux réutiliser `SELECT`, `WHERE`, `ORDER BY`, `TOP`, `AND`, `OR`, `IN`, `BETWEEN`, `LIKE`, `IS NULL`, `IS NOT NULL`. **Aucune variable, jointure, procédure, vue, table temporaire ni modification de donnée.** Le terme « moteur de recherche » désigne ici un fichier de requêtes SQL, pas une application avec écran.

## Livrable

Crée `Recherche_AdventureWorks_Etape02.sql` et écris **quatre requêtes autonomes**. Sépare-les par des commentaires explicites : cela aidera une collègue à relancer chaque recherche dans SSMS.

1. **Sélection catalogue premium.** Afficher au plus **10** produits dont la couleur vaut `Black` **ou** `Red` et dont le prix catalogue est **compris entre 500 et 2 000, bornes incluses**. Colonnes : `ProductID`, `ProductNumber`, `Name`, `Color`, `ListPrice`. Trier par prix décroissant, puis identifiant croissant.
2. **Trouver des modèles Road renseignés.** Afficher `ProductID`, `Name`, `Color` pour les noms **commençant** par `Road` avec **une couleur connue**, par identifiant croissant. L'ordre doit être stable.
3. **Identifier les fiches catalogue à revoir.** Afficher `ProductID`, `Name`, `Color`, `ListPrice` pour les produits dont la couleur est **manquante** **ou** dont le prix catalogue est **égal à zéro**. Trier par identifiant croissant. Ici, le `OR` doit permettre l'un **ou** l'autre cas : un produit peut satisfaire les deux.
4. **Répertoire employé ciblé.** Afficher au plus **10** personnes du type `EM` dont le nom commence par `Sm`, avec `BusinessEntityID`, `FirstName`, `LastName`, `PersonType`, par identifiant croissant. Ne pas inventer de jointure avec une table RH.

**Pour chaque requête :** note les colonnes affichées, le nombre de lignes **observé sur ton installation**, un exemple de ligne lorsque le résultat n'est pas vide, et une phrase expliquant pourquoi `AND` ou `OR` convient.

## Tests de recette à effectuer dans SSMS

| Recherche | Test attendu | Piège à éviter |
|---|---|---|
| Premium | Au plus 10 lignes ; chaque couleur autorisée et chaque prix entre 500 et 2 000 | `AND` sans parenthèses après un `OR` de couleurs |
| Road | Tous les noms commencent par `Road`, couleurs non `NULL` | Confondre `LIKE 'Road%'` avec une égalité exacte |
| À revoir | Chaque ligne satisfait au moins un des deux motifs de revue | `Color = NULL` au lieu de `Color IS NULL` |
| Annuaire | Au plus 10 lignes du type `EM`, nom correspondant au préfixe `Sm` | Employer la mauvaise table ou oublier le tri pour `TOP` |

> [!tip]- Conseils sans solution
> Commence chaque requête par `SELECT ... FROM` et ajoute le filtre ensuite. La première mission a besoin de `IN` et `BETWEEN`. La deuxième a besoin de `LIKE` et `IS NOT NULL`. La troisième se traduit par `IS NULL OR ...`. La quatrième combine une égalité et un préfixe texte.

> [!success]- Corrigé complet et justification
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Les dix premiers produits premium, couleurs autorisées.
> SELECT TOP (10) ProductID, ProductNumber, Name, Color, ListPrice
> FROM Production.Product
> WHERE Color IN ('Black', 'Red')
>   AND ListPrice BETWEEN 500 AND 2000
> ORDER BY ListPrice DESC, ProductID ASC;
>
> -- 2. Modèles Road avec une couleur renseignée.
> SELECT ProductID, Name, Color
> FROM Production.Product
> WHERE Name LIKE 'Road%'
>   AND Color IS NOT NULL
> ORDER BY ProductID ASC;
>
> -- 3. Produits dont une donnée commerciale mérite contrôle.
> SELECT ProductID, Name, Color, ListPrice
> FROM Production.Product
> WHERE Color IS NULL OR ListPrice = 0
> ORDER BY ProductID ASC;
>
> -- 4. Fiches employés dont le nom commence par Sm.
> SELECT TOP (10) BusinessEntityID, FirstName, LastName, PersonType
> FROM Person.Person
> WHERE PersonType = 'EM'
>   AND LastName LIKE 'Sm%'
> ORDER BY BusinessEntityID ASC;
> ```
>
> **Mission 1 :** `IN` autorise deux couleurs ; `BETWEEN` impose simultanément les bornes incluses ; le tri et `TOP` déterminent les dix premières lignes du classement. **Mission 2 :** le motif `'Road%'` ne correspond qu'au début du nom, tandis que `IS NOT NULL` enlève les couleurs manquantes. **Mission 3 :** `OR` permet de retenir aussi bien une couleur absente qu'un prix nul ; une condition `AND` aurait demandé les deux anomalies ensemble. **Mission 4 :** la conjonction conserve uniquement les fiches qui passent les deux filtres, sans nécessiter de jointure. **Aucun résultat chiffré n'est supposé** : copie les résultats réellement constatés dans ton compte rendu.

## Bilan attendu

Explique, à partir de ton script : pourquoi le choix de plusieurs couleurs se traduit par `IN`, pourquoi `BETWEEN` convient ici sur les prix mais peut être risqué avec des dates comportant une heure, et pourquoi la troisième recherche ne peut pas se limiter à `NOT (Color = 'Black')`.

**Évolution prochaine :** après les chapitres sur les calculs et les agrégations, tu pourras produire des indicateurs à partir de ces vues. Pour l'instant, tu réalises un **catalogue consultable**, pas un tableau de bord statistique.

- [x] **Étape 02 validée** : quatre requêtes testées et justifiées, sans modification de base. #suivi-sql-server-lbd ✅ 2026-11-20

[[Chapitre 06 - Recherches avec IN BETWEEN LIKE et NULL|← Chapitre 06]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]]
