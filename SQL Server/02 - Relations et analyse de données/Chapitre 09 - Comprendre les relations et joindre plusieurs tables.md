---
title: "Chapitre 09 — Comprendre les relations et joindre plusieurs tables"
type: chapitre
parcours: sql-server-lbd
partie: 2
ordre: 9
obligatoire: true
tags: [sql-server, adventureworks2025, relations, analyse]
---

# Chapitre 09 — Comprendre les relations et joindre plusieurs tables

> [!info] Navigation
> [[Chapitre 08 - Regrouper et résumer les données|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire de la partie 2]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 10 - Conserver les lignes sans correspondance|Étape suivante →]]

**Mission métier :** associer produits, sous-catégories, catégories et commandes pour obtenir des informations qu’une table isolée ne contient pas.

**Prérequis maîtrisés :** chapitres 01 à 08, surtout `SELECT`, `WHERE`, `ORDER BY`, `COUNT`, `GROUP BY` et `HAVING`.

**À la fin du chapitre, tu sauras :** repérer PK/FK et cardinalités ; écrire `INNER JOIN ... ON` ; qualifier les colonnes ; chaîner trois tables ; repérer la multiplication des lignes.

> [!note] Environnement commun
> Exécute les requêtes dans **AdventureWorks2025 (édition OLTP)**. Les exemples sont en **lecture seule**. Les chiffres exacts dépendent de la sauvegarde et doivent être constatés dans SSMS ; les invariants indiqués dans les contrôles, eux, sont vérifiables.

## 1. Pourquoi une seule table ne suffit plus

Au chapitre 08, nous pouvions compter les produits **par couleur**, car `Color` se trouve directement dans `Production.Product`. Pour compter les produits **par catégorie commerciale**, il faut aller chercher la catégorie dans d'autres tables. C'est une question de **relations**, pas un nouveau calcul.

Dans AdventureWorks2025, la chaîne principale est :

| Table | Une ligne représente | Colonne de liaison |
|---|---|---|
| `Production.Product` | une référence produit | `ProductID` identifie le produit ; `ProductSubcategoryID` indique sa sous-catégorie éventuelle |
| `Production.ProductSubcategory` | une sous-catégorie | `ProductSubcategoryID` l'identifie ; `ProductCategoryID` indique sa catégorie |
| `Production.ProductCategory` | une catégorie commerciale | `ProductCategoryID` l'identifie |

**Clé primaire (PK)** : colonne, ou ensemble de colonnes, qui identifie de manière unique une ligne. **Clé étrangère (FK)** : valeur qui renvoie vers une clé d'une autre table. Nous étudions leur rôle ; leur création avec `CREATE TABLE` arrivera en partie 3.

On parle de relation **un-à-plusieurs** : une sous-catégorie peut concerner plusieurs produits, mais un produit a au plus une sous-catégorie dans ce modèle. Une sous-catégorie appartient à une catégorie. `ProductSubcategoryID` peut être `NULL` pour certains produits : ils n'ont pas de sous-catégorie associée.

Imagine trois fiches `P1`, `P2`, `P3`, dont `P1` et `P2` pointent vers la sous-catégorie `S1` et `P3` vers aucune. Une jointure interne avec les sous-catégories produira **deux** lignes, pas trois ; la fiche sans correspondance sera écartée. C'est le comportement que nous allons apprendre à contrôler.

## 2. Première jointure interne : rattacher chaque produit à sa sous-catégorie

```sql
USE [AdventureWorks2025];

SELECT TOP (15)
       p.ProductID,
       p.Name AS Produit,
       s.Name AS SousCategorie
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
ORDER BY p.ProductID ASC;
```

Lis-la morceau par morceau :

1. `FROM Production.Product AS p` désigne la table de départ, abrégée `p`.
2. `INNER JOIN ... AS s` ajoute la table des sous-catégories, abrégée `s`.
3. `ON p.ProductSubcategoryID = s.ProductSubcategoryID` donne la **règle de correspondance**. Les deux colonnes participent à la comparaison, mais n'ont pas le même rôle métier : clé étrangère côté produit et identifiant côté sous-catégorie.
4. `SELECT p.Name AS Produit, s.Name AS SousCategorie` récupère deux noms issus de deux tables. L'alias après `AS` dans `SELECT` est un **nom de colonne affichée** ; `AS p` après un nom de table est un **alias de table**.
5. `ORDER BY p.ProductID` rend le classement déterministe ; sans lui l'ordre ne serait pas garanti.

**À observer dans SSMS :** trois colonnes, au plus quinze lignes, avec une sous-catégorie **renseignée** pour chaque produit retourné. Aucune fiche sans sous-catégorie n'est affichée par cette jointure.

> [!warning] Ne lie pas deux tables sur leurs noms
> La liaison se fait sur des identifiants compatibles, pas sur des libellés qui peuvent se répéter. `ON p.ProductID = s.ProductSubcategoryID` est syntaxiquement possible, mais **faux métier** ; une requête qui s'exécute n'est pas forcément correcte.

## 3. Comment raisonner sur les lignes et les doublons apparents

**Cardinalité** signifie ici : combien de lignes de la seconde table peuvent correspondre à une ligne de la première ? Avec une sous-catégorie (clé unique) pour chaque produit, ce `INNER JOIN` retourne **au plus une ligne par produit**.

```sql
SELECT COUNT(*) AS ProduitsAvecSousCategorie
FROM Production.Product
WHERE ProductSubcategoryID IS NOT NULL;

SELECT COUNT(*) AS ProduitsRattaches
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID;
```

**Contrôle attendu :** les deux nombres coïncident si l'intégrité référentielle de la base est respectée. Une différence serait un motif d'investigation, pas un nombre à inventer.

Une relation un-à-plusieurs peut au contraire **multiplier** les lignes. Une commande possède potentiellement plusieurs lignes de détail :

```sql
SELECT TOP (15)
       h.SalesOrderID,
       h.OrderDate,
       d.SalesOrderDetailID,
       d.ProductID,
       d.OrderQty
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.SalesOrderDetail AS d
    ON h.SalesOrderID = d.SalesOrderID
ORDER BY h.SalesOrderID, d.SalesOrderDetailID;
```

Ici, le même `SalesOrderID` peut apparaître plusieurs fois : chaque ligne décrit **un article de cette commande**, ce n'est pas un doublon à supprimer aveuglément avec `DISTINCT`. `COUNT(*)` après cette jointure compte les **lignes de commande associées**, pas le nombre de commandes distinctes. Pour compter les commandes distinctes, `COUNT(DISTINCT h.SalesOrderID)` peut être utilisé.

## 4. Ajouter une troisième table sans perdre le fil

Chaque produit de catalogue est rattaché à une sous-catégorie qui elle-même est rattachée à une catégorie. Il faut deux liens `ON` successifs :

```sql
SELECT TOP (20)
       p.ProductID,
       p.Name AS Produit,
       s.Name AS SousCategorie,
       c.Name AS Categorie,
       p.ListPrice
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
INNER JOIN Production.ProductCategory AS c
    ON s.ProductCategoryID = c.ProductCategoryID
ORDER BY c.Name, s.Name, p.ProductID;
```

La première jointure relie **produit → sous-catégorie**. La deuxième relie **sous-catégorie → catégorie**. Ne saute pas une liaison et ne compare pas directement le produit à une catégorie au hasard. Sur les fiches sans sous-catégorie, cette chaîne interne ne renvoie rien.

Pour une question métier plus ciblée, `WHERE` sélectionne **après** les correspondances :

```sql
SELECT p.ProductID, p.Name, s.Name AS SousCategorie
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE s.Name LIKE N'Mountain%'
ORDER BY p.ProductID;
```

Tu connais déjà `WHERE` et `LIKE` : la seule nouveauté est d'utiliser dans le filtre une colonne de la table jointe. `LIKE N'Mountain%'` est un **exemple de critère** ; si la sauvegarde ne contient pas de catégorie correspondante, le résultat sera vide, sans que la syntaxe soit fausse.

## 5. Agréger correctement après la jointure

Après une jointure, tu peux réutiliser `COUNT`, `GROUP BY` et `HAVING` du chapitre 08 pour répondre à une nouvelle question : **combien de produits par catégorie ?**

```sql
SELECT c.ProductCategoryID,
       c.Name AS Categorie,
       COUNT(*) AS NombreProduits
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
INNER JOIN Production.ProductCategory AS c
    ON s.ProductCategoryID = c.ProductCategoryID
GROUP BY c.ProductCategoryID, c.Name
ORDER BY NombreProduits DESC, c.ProductCategoryID;
```

Nous regroupons par identifiant **et** nom : c'est l'identifiant qui distingue sûrement deux catégories ; le nom explique le résultat au lecteur. `COUNT(*)` décrit les produits **avec sous-catégorie valide**, pas la totalité de `Production.Product`.

Une vérification utile est de comparer : (a) le total des lignes de la jointure et (b) la somme des `NombreProduits` du rapport ; ils doivent coïncider. Pour inclure les produits sans sous-catégorie, il faudra utiliser `LEFT JOIN`, étudié au chapitre 10.

> [!tip] Méthode de débogage
> Commence par `SELECT TOP (20)` des **identifiants des deux tables** et vérifie la liaison. Ensuite seulement ajoute les noms, le filtre et enfin les agrégats. Si un résultat gonfle subitement, cherche une relation un-à-plusieurs.

## Erreurs à éviter et contrôles

- **Croire que `INNER JOIN` conserve toutes les fiches** : seules les paires correspondantes survivent.
- **Choisir `ON p.ProductID = s.ProductSubcategoryID` parce que les deux colonnes sont des nombres** : la comparaison n’a aucun sens métier.
- **Confondre `COUNT(*)` et nombre de commandes** après une jointure entête/détail : la relation un-à-plusieurs multiplie les lignes.
- **Oublier l’alias** quand `Name` existe dans plusieurs tables : écrire `p.Name` ou `s.Name` explicitement.

## À toi de pratiquer

> [!question]- Atelier 09.1 — Associer produit et sous-catégorie
> **Mission.** Afficher les 12 premiers produits **rattachés à une sous-catégorie**, avec `ProductID`, `Produit` et `SousCategorie`. Classer par `ProductID` croissant.

> **Contrôles.** Au plus 12 lignes, trois colonnes ; chaque ligne a une sous-catégorie non `NULL`; l’ordre suit `ProductID`.

> > [!tip]- Indice
> > Relie `p.ProductSubcategoryID` à `s.ProductSubcategoryID` et utilise `TOP (12)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (12) p.ProductID, p.Name AS Produit,
> >        s.Name AS SousCategorie
> > FROM Production.Product AS p
> > INNER JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > ORDER BY p.ProductID;
> > ```
>
> > `INNER JOIN` garde uniquement les couples correspondants ; `TOP` intervient sur un tri stable. Si un produit manque, vérifie sa sous-catégorie avant de conclure à une erreur.


> [!question]- Atelier 09.2 — Retrouver la catégorie de chaque produit
> **Mission.** Produire les 20 premières fiches **rattachées à une catégorie**, avec identifiant et nom du produit, nom de sous-catégorie et de catégorie ; trier par identifiant du produit.

> **Contrôles.** Quatre colonnes et au plus 20 lignes ; les deux libellés de catégories proviennent de tables différentes.

> > [!tip]- Indice
> > Il faut **deux** `INNER JOIN` : produit → sous-catégorie → catégorie.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (20) p.ProductID, p.Name AS Produit,
> >        s.Name AS SousCategorie, c.Name AS Categorie
> > FROM Production.Product AS p
> > INNER JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > INNER JOIN Production.ProductCategory AS c
> >     ON s.ProductCategoryID = c.ProductCategoryID
> > ORDER BY p.ProductID;
> > ```
>
> > `p` ne porte pas de `ProductCategoryID` direct. La seconde liaison utilise `s.ProductCategoryID` : l’absence de sous-catégorie empêche donc la fiche d’être retenue par ces jointures internes.


> [!question]- Atelier 09.3 — Filtrer sur une table jointe
> **Mission.** Lister les produits associés à une sous-catégorie dont le nom **commence par** `Road`. Afficher `ProductID`, `Produit`, `SousCategorie` ; ordre alphabétique par sous-catégorie puis identifiant.

> **Contrôles.** Toutes les valeurs `SousCategorie` retournées commencent par `Road` ; zéro ligne éventuelle n’est pas une erreur SQL.

> > [!tip]- Indice
> > Le filtre est `WHERE s.Name LIKE N'Road%'`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name AS Produit,
> >        s.Name AS SousCategorie
> > FROM Production.Product AS p
> > INNER JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > WHERE s.Name LIKE N'Road%'
> > ORDER BY s.Name, p.ProductID;
> > ```
>
> > `ON` exprime la relation ; `WHERE` exprime la sélection métier. Les deux colonnes de tri rendent l’ordre reproductible en cas de noms de sous-catégorie identiques.


> [!question]- Atelier 09.4 — Comparer produits rattachés et produits sans sous-catégorie
> **Mission.** Écrire **deux requêtes** : compter les produits dont `ProductSubcategoryID` est connu puis compter les lignes de la jointure interne `Product`/`ProductSubcategory`. Expliquer quand les résultats devraient être identiques.

> **Contrôles.** Chaque requête renvoie un entier ; en présence de clés cohérentes, ces compteurs sont égaux.

> > [!tip]- Indice
> > La première requête ne nécessite pas de jointure ; la seconde utilise `COUNT(*)` après `INNER JOIN`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT COUNT(*) AS AvecSousCategorieDeclaree
> > FROM Production.Product
> > WHERE ProductSubcategoryID IS NOT NULL;
> > 
> > SELECT COUNT(*) AS AvecCorrespondance
> > FROM Production.Product AS p
> > INNER JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID;
> > ```
>
> > La première valeur mesure la présence d’un identifiant ; la seconde l’existence effective d’une correspondance. Si une FK non valide était permise, elles pourraient diverger : ne présume pas du résultat sans vérifier les contraintes.


> [!question]- Atelier 09.5 — Décomposer une commande
> **Mission.** Afficher 15 lignes de détail avec `SalesOrderID`, `SalesOrderDetailID`, `OrderDate`, `ProductID`, `OrderQty`. Trier par identifiant de commande puis identifiant de détail.

> **Contrôles.** Une commande peut se répéter ; `SalesOrderDetailID` identifie les lignes. Au plus 15 lignes.

> > [!tip]- Indice
> > Le lien est `h.SalesOrderID = d.SalesOrderID`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (15) h.SalesOrderID, d.SalesOrderDetailID,
> >        h.OrderDate, d.ProductID, d.OrderQty
> > FROM Sales.SalesOrderHeader AS h
> > INNER JOIN Sales.SalesOrderDetail AS d
> >     ON h.SalesOrderID = d.SalesOrderID
> > ORDER BY h.SalesOrderID, d.SalesOrderDetailID;
> > ```
>
> > La table `Header` fournit la date de la commande, `Detail` fournit les produits et quantités. Un même `SalesOrderID` répété est normal dans une relation un-à-plusieurs.


> [!question]- Atelier 09.6 — Compter les produits par catégorie
> **Mission.** Présenter chaque catégorie commerciale **présente parmi les produits rattachés** avec `ProductCategoryID`, `Categorie` et `NombreProduits`, classée par effectif décroissant puis identifiant.

> **Contrôles.** Une ligne par catégorie identifiée ; aucun produit sans sous-catégorie n’est compté ; les effectifs sont positifs.

> > [!tip]- Indice
> > Deux jointures, puis `GROUP BY c.ProductCategoryID, c.Name`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT c.ProductCategoryID, c.Name AS Categorie,
> >        COUNT(*) AS NombreProduits
> > FROM Production.Product AS p
> > INNER JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > INNER JOIN Production.ProductCategory AS c
> >     ON s.ProductCategoryID = c.ProductCategoryID
> > GROUP BY c.ProductCategoryID, c.Name
> > ORDER BY NombreProduits DESC, c.ProductCategoryID;
> > ```
>
> > `COUNT(*)` compte les produits issus de la chaîne de jointures, et non les sous-catégories. Grouper aussi par identifiant évite de fusionner des catégories homonymes.


> [!question]- Atelier 09.7 — Éviter de compter une commande plusieurs fois
> **Mission.** Sur `SalesOrderHeader` rejoint à `SalesOrderDetail`, calculer deux colonnes : `LignesDeCommande` avec `COUNT(*)`, et `CommandesDistinctes` avec `COUNT(DISTINCT h.SalesOrderID)`. Expliquer pourquoi la première valeur peut être supérieure.

> **Contrôles.** Une seule ligne ; `LignesDeCommande` est supérieur ou égal à `CommandesDistinctes`.

> > [!tip]- Indice
> > Utilise la même jointure que l’atelier 09.5, mais remplace les colonnes affichées par deux agrégats.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT COUNT(*) AS LignesDeCommande,
> >        COUNT(DISTINCT h.SalesOrderID) AS CommandesDistinctes
> > FROM Sales.SalesOrderHeader AS h
> > INNER JOIN Sales.SalesOrderDetail AS d
> >     ON h.SalesOrderID = d.SalesOrderID;
> > ```
>
> > Chaque ligne de détail contribue à `COUNT(*)`. Plusieurs lignes ayant le même identifiant de commande ne comptent qu’une fois dans `COUNT(DISTINCT ...)`. Ne confonds pas nombre de lignes et nombre d’entités métier.


## Défi de compréhension

**Sans SQL :** une commande contient trois lignes de détail. Une jointure `Header`/`Detail` renvoie-t-elle une ou trois lignes pour cette commande ? Pourquoi ? Vérifie ensuite avec l’atelier 09.5.

## Sources pour vérifier la syntaxe

[Microsoft — `FROM` et `JOIN`](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/from-transact-sql?view=sql-server-ver17) · [Microsoft — comprendre les jointures](https://learn.microsoft.com/fr-fr/sql/relational-databases/performance/joins?view=sql-server-ver17)

- [ ] **Chapitre 09 validé** : tous les ateliers résolus, requêtes testées et résultats interprétés. #suivi-sql-server-lbd

**Suite :** [[Chapitre 10 - Conserver les lignes sans correspondance|Continuer →]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]]
