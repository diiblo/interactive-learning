---
title: "Chapitre 02 — Lire des données avec SELECT"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 2
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 02 — Lire des données avec SELECT

> [!info] Navigation
> [[Chapitre 01 - Découvrir SQL Server et installer AdventureWorks2025|← Chapitre 01]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** rédiger une consultation lisible du catalogue et de l'annuaire AdventureWorks, en choisissant précisément les colonnes dont un utilisateur a besoin.

**Prérequis :** chapitre 01 : connexion SSMS, `USE`, `SELECT`, `FROM`, un premier alias `AS` et reconnaissance du couple schéma.table.

**Compétences :** projection de colonnes, `SELECT *`, renommage des en-têtes, qualification des tables, lecture des résultats et distinction entre identifiant et libellé.

## 1. Le problème métier : une table peut contenir trop d'informations

Une responsable du catalogue veut exporter les références et les prix des produits. Le service RH préfère une liste de noms et de prénoms. Envoyer toutes les colonnes à ces deux personnes rendrait leurs fichiers difficiles à exploiter.

Le rôle de `SELECT` est de **choisir ce que le résultat affiche** ; le rôle de `FROM` est d'**indiquer d'où proviennent les lignes**. Dans ce chapitre, chaque requête porte sur **une seule table**. Les relations entre tables viendront dans une autre partie.

Voici notre première sélection utile :

```sql
USE [AdventureWorks2025];

SELECT ProductID, Name, ProductNumber, ListPrice
FROM Production.Product;
```

Observe les colonnes :

- `ProductID` : identifiant numérique du produit. Il sert à distinguer deux produits, même s'ils ont le même libellé.
- `Name` : nom commercial du produit.
- `ProductNumber` : référence attribuée au produit.
- `ListPrice` : prix catalogue. Ce champ ne représente pas nécessairement le prix effectivement payé dans une commande ; nous n'en déduirons pas des ventes.

Le résultat contient **quatre colonnes dans cet ordre** ; chaque produit constitue une ligne. Le nombre total de produits dépend du contenu de la sauvegarde. Le cours ne t'impose pas un chiffre invérifié.

## 2. Anatomie d'une requête simple

```sql
SELECT ProductID, Name
FROM Production.Product;
```

La première ligne choisit deux colonnes, séparées par une virgule. La seconde désigne la table. Le point dans `Production.Product` sépare un **schéma** (`Production`) d'une **table** (`Product`). Le point-virgule termine l'instruction.

Tu peux écrire la requête sur une ligne, mais le format sur plusieurs lignes facilite la lecture et l'entretien. SQL Server ne se base pas sur les retours à la ligne pour déterminer les colonnes.

Le moteur lit les enregistrements nécessaires puis fabrique une **grille de résultats**. Cela ne crée ni ne modifie des lignes. Les noms des colonnes de la grille reflètent les colonnes de la table tant qu'aucun alias n'est défini.

### Distinguer la structure de la sortie

Tu peux représenter une ligne fictive comme suit pour comprendre la forme (ce tableau **n'est pas une extraction garantie** de la sauvegarde) :

| ProductID | Name | ListPrice |
|---:|---|---:|
| … | … | … |

On annonce donc **les colonnes attendues**, plutôt que de faire croire que des prix précis ont été mesurés dans AdventureWorks2025 sans l'avoir exécutée.

## 3. `SELECT *` : voir toutes les colonnes, mais pas toujours le bon choix

```sql
SELECT *
FROM Production.Product;
```

L'astérisque signifie **toutes les colonnes disponibles**. C'est pratique pour explorer une table inconnue ou vérifier une sauvegarde. En revanche, ce n'est pas une bonne habitude pour un export ou une application : de nombreuses colonnes deviennent inutiles et le format du résultat peut changer lorsque la table évolue.

Compare avec :

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product;
```

La seconde requête affiche exactement les trois champs utiles à une liste tarifaire ; elle est plus explicite et plus facile à maintenir. La sélection de colonnes ne **filtre pas les lignes** : enlever des colonnes ne réduit pas le nombre de produits. Nous verrons le filtrage avec `WHERE` au chapitre 04.

## 4. Renommer les colonnes affichées avec `AS`

Les noms techniques sont importants pour SQL Server mais ne sont pas toujours adaptés à un lecteur métier.

```sql
SELECT ProductID AS ReferenceInterne,
       Name AS Produit,
       ListPrice AS PrixCatalogue
FROM Production.Product;
```

`AS` crée un **alias d'affichage**. Il ne modifie aucun nom dans la base. Ici, la grille contient `ReferenceInterne`, `Produit` et `PrixCatalogue` dans cet ordre.

Pour insérer des espaces dans un titre, utilise des **crochets** T-SQL :

```sql
SELECT ProductNumber AS [Référence produit],
       Name AS [Nom du produit],
       ListPrice AS [Prix catalogue]
FROM Production.Product;
```

Les crochets protègent un identifiant composé de plusieurs mots. N'utilise pas des guillemets simples pour un alias : en SQL, ils servent d'abord à écrire des chaînes de texte. Dans tes exercices, retiens les crochets pour des titres lisibles.

### Les colonnes de `Person.Person`

Une seconde table utile est `Person.Person`. Elle possède notamment `BusinessEntityID`, `FirstName`, `MiddleName` et `LastName` :

```sql
SELECT BusinessEntityID AS Identifiant,
       FirstName AS Prenom,
       LastName AS Nom
FROM Person.Person;
```

`BusinessEntityID` est un identifiant ; `FirstName` et `LastName` sont des informations affichables. Certains champs, par exemple `MiddleName`, peuvent valoir `NULL` (absence de valeur renseignée). **`NULL` ne signifie ni zéro ni chaîne vide.** Nous apprendrons à filtrer les valeurs absentes plus tard ; pour l'instant, il suffit de les reconnaître.

## 5. Deux erreurs fréquentes à identifier

**Erreur de colonne** : `SELECT ProductName FROM Production.Product;` ne fonctionne pas, car cette table expose une colonne `Name`, pas `ProductName`. Renommer une colonne en sortie ne crée pas une nouvelle colonne physique dans la table.

**Erreur de table** : `FROM Product` peut échouer si le schéma par défaut de l'utilisateur n'est pas `Production`. Écrire `FROM Production.Product` supprime cette ambiguïté.

**Erreur d'interprétation** : l'ordre visible des lignes n'est pas un ordre garanti. Sans `ORDER BY`, tu ne peux pas affirmer que le premier produit est « le moins cher » ou « le plus ancien ».

## 6. Ateliers progressifs — quatre besoins réels

Les exercices ne demandent **ni `WHERE`, ni tri, ni agrégation**. Compare les noms de colonnes et les données dans SSMS, sans inventer le nombre de lignes.

> [!question]- Atelier 02.1 — Une carte produit épurée
> **À faire :** Le service achats a besoin, dans cet ordre, de l'identifiant, du nom et du prix catalogue de **chaque produit**. Affiche exactement ces trois colonnes sans alias.
>
> **Vérification :** Les en-têtes sont `ProductID`, `Name`, `ListPrice`. Le nombre de lignes est le même que celui de `SELECT * FROM Production.Product;`.
>
> > [!tip]- Indice facultatif
> > Écris une liste de colonnes explicites après `SELECT`. Aucune limitation ni condition n'est nécessaire.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ListPrice
> > FROM Production.Product;
> > ```
> >
> > **Pourquoi cela fonctionne :** `SELECT` sélectionne trois colonnes mais toutes les lignes ; `FROM` cible la table des produits. Aucun tri ni filtre n'a été ajouté.

> [!question]- Atelier 02.2 — Une fiche pour les utilisateurs métiers
> **À faire :** Produis une liste avec référence produit, nom et prix, renommés respectivement **Référence**, **Désignation** et **Prix affiché**.
>
> **Vérification :** La grille présente exactement trois colonnes avec ces libellés, y compris les espaces et l'accent. Les valeurs sont celles des champs d'origine.
>
> > [!tip]- Indice facultatif
> > Réutilise `ProductNumber`, `Name` et `ListPrice`, avec `AS [titre avec espaces]`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductNumber AS [Référence],
> >        Name AS [Désignation],
> >        ListPrice AS [Prix affiché]
> > FROM Production.Product;
> > ```
> >
> > **Pourquoi cela fonctionne :** Les crochets conservent les espaces et les accents dans les en-têtes. L'alias ne modifie pas `ProductNumber` ni les autres champs en base.

> [!question]- Atelier 02.3 — Annuaire de l’entreprise
> **À faire :** Consulte l'annuaire `Person.Person` pour obtenir, dans cet ordre, l'identifiant, le prénom, le deuxième prénom et le nom de famille. Donne-leur des titres français sans espace, à l'exception de `DeuxiemePrenom`.
>
> **Vérification :** Quatre colonnes : `Identifiant`, `Prenom`, `DeuxiemePrenom`, `Nom`. Certaines cases de `DeuxiemePrenom` peuvent afficher `NULL`, sans erreur.
>
> > [!tip]- Indice facultatif
> > Les noms techniques utiles sont `BusinessEntityID`, `FirstName`, `MiddleName` et `LastName`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT BusinessEntityID AS Identifiant,
> >        FirstName AS Prenom,
> >        MiddleName AS DeuxiemePrenom,
> >        LastName AS Nom
> > FROM Person.Person;
> > ```
> >
> > **Pourquoi cela fonctionne :** Les quatre champs existent dans `Person.Person`. La valeur absente n'est pas un défaut de requête : SQL Server restitue `NULL` lorsque la colonne n'a pas de valeur renseignée.

> [!question]- Atelier 02.4 — Explorer puis réduire un résultat
> **À faire :** Exécute d'abord une lecture de **toutes les colonnes** de `Production.Product`, puis réécris-la pour ne conserver que `ProductID`, `ProductNumber`, `Name` et `Color`. Explique ce qui change et ce qui ne change pas.
>
> **Vérification :** La première grille a davantage de colonnes. La seconde en a exactement quatre. Le nombre de lignes reste le même pour les deux requêtes, et aucun produit n'a été modifié.
>
> > [!tip]- Indice facultatif
> > Compare `SELECT *` et `SELECT ProductID, ...` sur la **même** table.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > -- Exploration technique : toutes les colonnes.
> > SELECT *
> > FROM Production.Product;
> > 
> > -- Export ciblé : quatre colonnes seulement.
> > SELECT ProductID, ProductNumber, Name, Color
> > FROM Production.Product;
> > ```
> >
> > **Pourquoi cela fonctionne :** L'astérisque demande toute la structure, tandis que la seconde requête choisit quatre champs. Les deux requêtes portent sur les mêmes lignes, car aucun filtrage n'est introduit.

## 7. Autocontrôle : suis-je prêt pour les tris ?

1. Quelle clause définit la table consultée ?
2. `AS [Prix catalogue]` change-t-il le nom physique de `ListPrice` ?
3. `SELECT *` est-il toujours préférable dans une application ?
4. Un `NULL` dans `MiddleName` est-il nécessairement une erreur ?

> [!success]- Réponses expliquées
> 1. `FROM` désigne la provenance. 2. Non, il ne change que le titre du résultat. 3. Non ; expliciter les colonnes évite l'envoi de données inutiles et stabilise l'interface. 4. Non, il indique une absence de valeur ; son traitement sera vu plus tard.

- [x] **Chapitre 02 validé** : quatre ateliers sans filtrage, et distinction claire entre colonnes et lignes. #suivi-sql-server-lbd ✅ 2026-11-18

**Navigation :** [[Chapitre 01 - Découvrir SQL Server et installer AdventureWorks2025|← Chapitre 01]] · [[Chapitre 03 - Trier et limiter les résultats|Chapitre 03 →]]
