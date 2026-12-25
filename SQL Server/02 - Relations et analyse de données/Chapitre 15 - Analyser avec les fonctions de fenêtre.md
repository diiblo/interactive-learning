---
title: "Chapitre 15 — Analyser avec les fonctions de fenêtre"
type: chapitre
parcours: sql-server-lbd
partie: 2
ordre: 15
obligatoire: true
tags: [sql-server, adventureworks2025, analyse, fenetres]
---

# Chapitre 15 — Analyser avec les fonctions de fenêtre

> [!info] Navigation
> [[Chapitre 14 - Structurer les requêtes avec les CTE|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire de la partie 2]] · [[01 - Tableau de bord|Progression]] · [[Étape 08 - Classer les clients et suivre les commandes|Fil rouge après ce chapitre →]] · [[Chapitre 16 - Concevoir un modèle relationnel|Suite : modélisation →]] · [[Chapitre 16 - Concevoir un modèle relationnel|Suite : modélisation →]] · [[Chapitre 16 - Concevoir un modèle relationnel|Suite : modélisation →]]

**Mission métier :** produire des classements reproductibles, des indicateurs conservant le détail de chaque ligne, des cumuls et des comparaisons entre commandes successives.

**Prérequis :** les chapitres 01 à 14, surtout le tri (`ORDER BY`), les jointures, `GROUP BY`, les agrégations et les CTE.

**Tu vas apprendre à :** distinguer regroupement et fenêtrage, utiliser `OVER` et `PARTITION BY`, classer avec `ROW_NUMBER`, `RANK` et `DENSE_RANK`, calculer des cumuls avec `ROWS`, retrouver la ligne précédente ou suivante avec `LAG` et `LEAD`, puis filtrer un classement grâce à une CTE.

> [!note] Environnement de travail
> Toutes les requêtes portent sur la base **AdventureWorks2025 OLTP**, sans modification de données. Exécute les exemples dans SSMS, un par un. Les valeurs chiffrées observées peuvent dépendre de la sauvegarde installée ; le cours fournit les règles de calcul et des tests vérifiables plutôt que des totaux inventés. Le laboratoire associé est `28 - Fonctions de fenêtre.sql`.

## 1. Pourquoi les fonctions de fenêtre changent la manière d'analyser

La direction souhaite connaître **le prix de chaque produit et le nombre total de produits de sa sous-catégorie**. Avec `GROUP BY`, tu sais obtenir une ligne par sous-catégorie, mais les lignes de produits disparaissent du résultat :

```sql
USE [AdventureWorks2025];

SELECT ProductSubcategoryID, COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY ProductSubcategoryID
ORDER BY ProductSubcategoryID;
```

Une **fonction de fenêtre** calcule un résultat sur un ensemble de lignes liées à la ligne courante, **sans supprimer cette ligne** :

```sql
SELECT ProductID, Name, ProductSubcategoryID,
       COUNT(*) OVER (PARTITION BY ProductSubcategoryID) AS TailleSousCategorie
FROM Production.Product
ORDER BY ProductSubcategoryID, ProductID;
```

Chaque produit reste visible. La colonne `TailleSousCategorie` répète l'effectif de la sous-catégorie à laquelle appartient le produit. Les produits dont `ProductSubcategoryID` vaut `NULL` forment eux aussi un groupe pour `PARTITION BY` : il ne faut pas interpréter ce groupe comme une vraie sous-catégorie référencée.

**Différence à retenir :** `GROUP BY` regroupe plusieurs lignes en une ligne par groupe ; `OVER` ajoute un calcul à chaque ligne du jeu de résultats. Dans cet exemple, le nombre de lignes est donc celui de `Production.Product`, même si la nouvelle colonne répète des valeurs.

## 2. Lire la clause OVER

La structure courante est la suivante :

```sql
FONCTION(...) OVER (
    PARTITION BY colonne_de_groupe
    ORDER BY colonne_de_tri, cle_unique
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
)
```

Les éléments sont **optionnels selon la fonction** :

- `PARTITION BY` sépare les lignes en groupes indépendants, comme « par client » ou « par sous-catégorie ». Sans lui, la fenêtre englobe toutes les lignes disponibles dans le résultat intermédiaire.
- `ORDER BY` **dans `OVER`** définit l'ordre logique utilisé par le classement ou le calcul séquentiel. Il ne garantit **pas** l'ordre d'affichage : garde un `ORDER BY` final quand l'énoncé exige un résultat trié.
- `ROWS ...` précise quelles lignes autour de la ligne courante participent à un agrégat ordonné. Nous l'utiliserons avec `SUM` et `AVG` ; elle n'a pas vocation à être ajoutée à `ROW_NUMBER` ou à `LAG`.

Tu connais déjà `COUNT`, `SUM` et `AVG`. Avec `OVER`, ces fonctions peuvent calculer un effectif, un total ou une moyenne **sur une fenêtre**, sans fusionner toutes les lignes du groupe.

```sql
SELECT TOP (15)
       SalesOrderID, CustomerID, TotalDue,
       COUNT(*) OVER (PARTITION BY CustomerID) AS CommandesDuClient
FROM Sales.SalesOrderHeader
ORDER BY CustomerID, SalesOrderID;
```

**Lecture :** chaque ligne représente toujours une commande. `CommandesDuClient` est le nombre de commandes du client concerné dans **l'ensemble des lignes retenues avant le `TOP`**, pas dans les seules quinze lignes affichées. Cette distinction évite une interprétation trompeuse des rapports limités par `TOP`.

## 3. Numéroter les lignes avec ROW_NUMBER

`ROW_NUMBER()` produit les nombres `1, 2, 3...` selon l'ordre donné **à l'intérieur de `OVER`**. Il sert à définir « première commande d'un client » ou « produit le plus cher d'une sous-catégorie ».

```sql
SELECT TOP (15)
       ProductID, Name, ListPrice,
       ROW_NUMBER() OVER (
           ORDER BY ListPrice DESC, ProductID ASC
       ) AS PositionPrix
FROM Production.Product
ORDER BY ListPrice DESC, ProductID ASC;
```

Deux produits peuvent avoir le même prix. Si l'on trie seulement par `ListPrice`, leur numéro relatif peut varier selon le plan SQL Server. Le critère supplémentaire `ProductID` garantit un ordre stable car c'est une **clé unique** dans cette table.

Pour recommencer le classement **à chaque sous-catégorie**, on ajoute `PARTITION BY` :

```sql
SELECT ProductID, Name, ProductSubcategoryID, ListPrice,
       ROW_NUMBER() OVER (
           PARTITION BY ProductSubcategoryID
           ORDER BY ListPrice DESC, ProductID
       ) AS PositionDansSousCategorie
FROM Production.Product
WHERE ProductSubcategoryID IS NOT NULL
ORDER BY ProductSubcategoryID, PositionDansSousCategorie;
```

Le filtre exclut ici les produits sans sous-catégorie, car nous cherchons un classement **par sous-catégorie connue**. Les positions recommencent à 1 lorsqu'on change de `ProductSubcategoryID`.

### Prendre les 3 premiers de chaque groupe

Le piège classique est d'écrire `WHERE ROW_NUMBER() OVER (...) <= 3`. **SQL Server ne permet pas d'utiliser directement une fonction de fenêtre dans `WHERE` de la même requête.** On la calcule d'abord dans une CTE, puis on filtre le résultat nommé :

```sql
;WITH ProduitsClasses AS (
    SELECT ProductID, Name, ProductSubcategoryID, ListPrice,
           ROW_NUMBER() OVER (
               PARTITION BY ProductSubcategoryID
               ORDER BY ListPrice DESC, ProductID
           ) AS Position
    FROM Production.Product
    WHERE ProductSubcategoryID IS NOT NULL
)
SELECT ProductSubcategoryID, ProductID, Name, ListPrice, Position
FROM ProduitsClasses
WHERE Position <= 3
ORDER BY ProductSubcategoryID, Position;
```

**Test :** chaque sous-catégorie retourne **au plus trois lignes** ; la position 1 existe pour chaque sous-catégorie présente ; aucune position ne se répète dans une sous-catégorie. Ce n'est pas `TOP (3)` global : chaque partition possède son propre classement.

## 4. Départager — ou conserver — les ex æquo

Trois fonctions similaires répondent à des besoins différents :

| Fonction | Deux premières valeurs ex æquo, puis valeur inférieure | Usage |
|---|---|---|
| `ROW_NUMBER()` | 1, 2, 3 | Position unique ; nécessite une règle de départage |
| `RANK()` | 1, 1, 3 | Même rang pour les ex æquo ; **saut** de rang |
| `DENSE_RANK()` | 1, 1, 2 | Même rang pour les ex æquo ; **aucun saut** |

Vérifions sur trois valeurs **de démonstration**, pour que le résultat soit connu avant de revenir aux données AdventureWorks :

```sql
SELECT Nom, Points,
       ROW_NUMBER() OVER (ORDER BY Points DESC, Nom) AS Numero,
       RANK() OVER (ORDER BY Points DESC) AS Rang,
       DENSE_RANK() OVER (ORDER BY Points DESC) AS RangDense
FROM (VALUES (N'Ada', 90), (N'Lin', 90), (N'Noé', 70)) AS Scores(Nom, Points)
ORDER BY Points DESC, Nom;
```

**Résultat déterminé :** Ada reçoit `Numero` 1, Lin reçoit 2, Noé reçoit 3 ; les rangs classiques sont `1, 1, 3` et les rangs denses `1, 1, 2`. **Pourquoi le `Nom` ne figure-t-il pas dans `RANK` ?** Parce que l'ajouter ferait disparaître l'égalité à 90 points. Le besoin métier commande la règle : position unique ou ex æquo autorisés.

Appliquons le même principe aux produits :

```sql
SELECT TOP (20) ProductID, Name, ListPrice,
       RANK() OVER (ORDER BY ListPrice DESC) AS RangPrix,
       DENSE_RANK() OVER (ORDER BY ListPrice DESC) AS RangDensePrix
FROM Production.Product
ORDER BY ListPrice DESC, ProductID;
```

**Attention :** aucun nombre précis d'ex æquo n'est annoncé ici. Observe ce qui se produit réellement sur ta sauvegarde.

## 5. Agréger sans perdre le détail : une part de la commande

Dans `Sales.SalesOrderDetail`, une ligne indique une référence et sa quantité (`OrderQty`). Pour connaître **la contribution de chaque ligne à la quantité totale de sa commande**, on peut utiliser `SUM` avec `PARTITION BY` :

```sql
SELECT TOP (20)
       SalesOrderID, SalesOrderDetailID, ProductID, OrderQty,
       SUM(OrderQty) OVER (PARTITION BY SalesOrderID) AS UnitesDansCommande
FROM Sales.SalesOrderDetail
ORDER BY SalesOrderID, SalesOrderDetailID;
```

Le total est répété sur toutes les lignes d'une même commande. Contrairement à `SUM(OrderQty)` avec `GROUP BY SalesOrderID`, chaque détail reste présent. Le test naturel est simple : le total de la fenêtre doit être **au moins égal** à la quantité de chaque ligne, car les quantités sont positives.

On peut également calculer une part exprimée en pourcentage, sans division entière :

```sql
SELECT TOP (20)
       SalesOrderID, SalesOrderDetailID, OrderQty,
       CAST(100.0 * OrderQty /
            SUM(OrderQty) OVER (PARTITION BY SalesOrderID)
            AS decimal(6, 2)) AS PartQuantitePourcent
FROM Sales.SalesOrderDetail
ORDER BY SalesOrderID, SalesOrderDetailID;
```

`100.0` force un calcul décimal. La part mesure la **quantité de cette ligne** dans **sa commande** ; ce n'est pas une part de chiffre d'affaires. Dans le catalogue AdventureWorks, `OrderQty` est positif, donc le dénominateur n'est pas nul pour une commande qui possède des détails. Les pourcentages arrondis peuvent totaliser **99,99 % ou 100,01 %** ; vérifier l'égalité stricte de leur somme à 100 serait une mauvaise règle de test.

## 6. Un total progressif avec ROWS

La direction souhaite voir comment évolue le montant total des commandes au fur et à mesure des commandes enregistrées. Les entêtes portent `TotalDue`, montant **d'une commande**, et `OrderDate`, sa date.

```sql
SELECT TOP (15)
       SalesOrderID, OrderDate, TotalDue,
       SUM(TotalDue) OVER (
           ORDER BY OrderDate, SalesOrderID
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS MontantCumule
FROM Sales.SalesOrderHeader
ORDER BY OrderDate, SalesOrderID;
```

**Lecture exacte de la fenêtre :** « de la première commande dans l'ordre choisi jusqu'à la commande courante incluse ». Le **premier cumul** correspond au `TotalDue` de la première commande ; le deuxième cumul correspond à la somme des deux premières, etc.

Pourquoi préciser `ROWS` ? Avec un agrégat ordonné, le cadre par défaut de SQL Server se comporte comme `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` lorsque le cadre n'est pas explicitement défini. Les lignes ayant la même valeur de tri peuvent alors être traitées ensemble. **Écrire `ROWS` et compléter le tri par une clé unique** rend le cumul ligne par ligne clair et reproductible. <https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-over-clause-transact-sql?view=sql-server-ver17>

**Important :** `TOP (15)` limite l'affichage ; il ne demande pas à SQL Server de recalculer la fenêtre seulement sur ces quinze lignes. Ici, comme le résultat est trié par la même clé que la fenêtre, les quinze premières correspondent au début de la série complète.

### Une moyenne glissante sur les trois dernières commandes

```sql
SELECT TOP (15)
       SalesOrderID, OrderDate, TotalDue,
       AVG(TotalDue) OVER (
           ORDER BY OrderDate, SalesOrderID
           ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
       ) AS MoyenneTroisCommandes
FROM Sales.SalesOrderHeader
ORDER BY OrderDate, SalesOrderID;
```

Le cadre inclut **la commande actuelle et au plus les deux précédentes**. Première ligne : une seule commande ; deuxième ligne : deux ; à partir de la troisième : trois. **Il ne s'agit pas d'une moyenne de trois jours**, car une journée peut contenir plusieurs commandes.

## 7. Comparer la commande précédente et la suivante avec LAG et LEAD

`LAG(expression)` récupère une valeur provenant d'une ligne antérieure **selon l'ordre de la fenêtre** ; `LEAD(expression)` récupère une valeur ultérieure. Elles deviennent très utiles pour analyser la succession des commandes **d'un même client**.

```sql
SELECT TOP (25)
       SalesOrderID, CustomerID, OrderDate,
       LAG(OrderDate) OVER (
           PARTITION BY CustomerID
           ORDER BY OrderDate, SalesOrderID
       ) AS DateCommandePrecedente,
       LEAD(OrderDate) OVER (
           PARTITION BY CustomerID
           ORDER BY OrderDate, SalesOrderID
       ) AS DateCommandeSuivante
FROM Sales.SalesOrderHeader
ORDER BY CustomerID, OrderDate, SalesOrderID;
```

Pour la première commande d'un client, il n'existe **pas** de commande précédente : `LAG` renvoie `NULL`. Pour sa dernière commande, `LEAD` renvoie `NULL`. Les partitions empêchent de récupérer par erreur la commande d'un autre client. Une même journée peut contenir plusieurs commandes du client : `SalesOrderID` fixe leur ordre.

### Calculer le temps écoulé, sans répéter LAG

Tu connais déjà les CTE et `DATEDIFF`. Utilisons-les ensemble :

```sql
;WITH Chronologie AS (
    SELECT SalesOrderID, CustomerID, OrderDate,
           LAG(OrderDate) OVER (
               PARTITION BY CustomerID
               ORDER BY OrderDate, SalesOrderID
           ) AS CommandePrecedente
    FROM Sales.SalesOrderHeader
)
SELECT TOP (25) CustomerID, SalesOrderID, OrderDate,
       CommandePrecedente,
       DATEDIFF(day, CommandePrecedente, OrderDate) AS JoursDepuisPrecedente
FROM Chronologie
ORDER BY CustomerID, OrderDate, SalesOrderID;
```

`DATEDIFF(day, ...)` **compte les frontières de jour franchies**, pas forcément des périodes complètes de 24 heures ; le libellé du rapport doit donc rester prudent. Quand la commande précédente est `NULL`, le délai l'est aussi. Les fonctions de fenêtre sont calculées **dans la CTE** avant l'application du `TOP` final, ce qui conserve le bon antécédent de chaque ligne.

## 8. Les pièges professionnels à éviter

| Piège | Conséquence | Bonne pratique |
|---|---|---|
| `ROW_NUMBER()` sans clé de départage | Les numéros entre valeurs égales peuvent varier | Terminer par une clé unique, telle que `ProductID` ou `SalesOrderID` |
| Ajouter un identifiant à `RANK()` | Les ex æquo métier disparaissent | Classer uniquement sur la mesure qui définit l'égalité |
| Mettre `ROW_NUMBER()` dans `WHERE` | Erreur SQL Server | Calculer dans une CTE puis filtrer son alias |
| Oublier `PARTITION BY CustomerID` dans `LAG` | Une commande peut être comparée à celle d'un autre client | Définir explicitement la population d'analyse |
| Confondre `ORDER BY` dans `OVER` et `ORDER BY` final | L'affichage n'est pas forcément trié | Écrire les deux si l'ordre final compte |
| Omettre `ROWS` pour un cumul ligne à ligne | Cadre ordonné ambigu pour les ex æquo | Écrire le cadre explicite et un ordre déterministe |
| Interpréter `AVG(... ROWS 2 PRECEDING)` comme trois jours | Mélange lignes et unités de temps | Dire « trois commandes » ; agréger par jour d'abord si l'analyse porte sur des jours |
| Additionner des `TotalDue` après jointure aux détails | Montants dupliqués par nombre de lignes | Travailler d'abord à la granularité commande |

## À toi de pratiquer

Les neuf ateliers sont progressifs. **Ne déplie le corrigé qu'après avoir exécuté ton propre SQL** et vérifié le résultat attendu. Les filtres, CTE et agrégations ont tous été introduits dans les chapitres précédents.

> [!question]- Atelier 15.1 — Mesurer les effectifs sans masquer les produits
> **Mission.** Afficher `ProductID`, `Name`, `ProductSubcategoryID` et le nombre de produits de la même sous-catégorie, **pour chaque produit**. Conserver aussi les produits dont la sous-catégorie est `NULL`. Trier par sous-catégorie, puis identifiant.
>
> **Tests.** Le résultat contient autant de lignes que `Production.Product` ; chaque produit apparaît une fois ; la colonne d'effectif est positive.
>
> > [!tip]- Indice
> > `COUNT(*) OVER (PARTITION BY ProductSubcategoryID)` ne supprime pas les lignes. Aucun `GROUP BY` n'est nécessaire.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ProductSubcategoryID,
> >        COUNT(*) OVER (PARTITION BY ProductSubcategoryID) AS TailleGroupe
> > FROM Production.Product
> > ORDER BY ProductSubcategoryID, ProductID;
> > ```
> >
> > Il y a toujours une ligne par `ProductID`. La fenêtre groupe logiquement les produits qui ont le même identifiant de sous-catégorie, y compris ceux dont la valeur est `NULL`. Un `GROUP BY ProductSubcategoryID` n'aurait retourné qu'une ligne par groupe et n'aurait pas conservé les noms des produits.

> [!question]- Atelier 15.2 — Donner une position stable aux produits les plus chers
> **Mission.** Afficher les dix produits aux plus grands `ListPrice` avec `ProductID`, `Name`, `ListPrice` et une colonne `PositionPrix` allant de 1 à 10. Départager deux prix égaux par le plus petit `ProductID`.
>
> **Tests.** Dix lignes au plus ; positions consécutives ; tri décroissant du prix, puis identifiant croissant.
>
> > [!tip]- Indice
> > Utilise `ROW_NUMBER() OVER (ORDER BY ListPrice DESC, ProductID)` et le même tri dans le `ORDER BY` final.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (10) ProductID, Name, ListPrice,
> >        ROW_NUMBER() OVER (
> >            ORDER BY ListPrice DESC, ProductID
> >        ) AS PositionPrix
> > FROM Production.Product
> > ORDER BY ListPrice DESC, ProductID;
> > ```
> >
> > `ROW_NUMBER` numérote selon le prix. Le second critère `ProductID` évite de départager les prix égaux de manière arbitraire. `TOP (10)` tronque le résultat **après** le classement ; les dix premières positions restent 1 à 10 si le catalogue a au moins dix produits.

> [!question]- Atelier 15.3 — Trouver les deux produits les plus chers par sous-catégorie
> **Mission.** Pour chaque `ProductSubcategoryID` **non nul**, conserver les produits de position 1 et 2 classés par prix décroissant, puis `ProductID` croissant. Afficher sous-catégorie, nom, prix et position.
>
> **Tests.** Jamais plus de deux produits par sous-catégorie ; pas de sous-catégorie `NULL` ; chaque position vaut 1 ou 2.
>
> > [!tip]- Indice
> > Place `ROW_NUMBER()` dans une CTE ; `WHERE Position <= 2` ne peut agir qu'après calcul de cette colonne.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH Classes AS (
> >     SELECT ProductID, Name, ProductSubcategoryID, ListPrice,
> >            ROW_NUMBER() OVER (
> >                PARTITION BY ProductSubcategoryID
> >                ORDER BY ListPrice DESC, ProductID
> >            ) AS Position
> >     FROM Production.Product
> >     WHERE ProductSubcategoryID IS NOT NULL
> > )
> > SELECT ProductSubcategoryID, Name, ListPrice, Position
> > FROM Classes
> > WHERE Position <= 2
> > ORDER BY ProductSubcategoryID, Position;
> > ```
> >
> > La CTE calcule la position **dans chaque sous-catégorie**. Le filtre final ne retient que les deux premières positions de chaque partition. Un `TOP (2)` placé directement sur `Production.Product` n'aurait retenu que deux produits pour **tout le catalogue**.

> [!question]- Atelier 15.4 — Comprendre les rangs ex æquo
> **Mission.** Sur le petit jeu `(Ada, 90)`, `(Lin, 90)`, `(Noé, 70)`, produire un classement comportant les colonnes `Nom`, `Points`, `Rang` et `RangDense`. Ensuite, expliquer à quelle place se trouve Noé avec chaque méthode.
>
> **Tests.** Ada et Lin ont le même rang 1. Noé obtient 3 avec `RANK` et 2 avec `DENSE_RANK`.
>
> > [!tip]- Indice
> > Les deux fonctions trient uniquement sur `Points DESC`. Ajouter `Nom` au `ORDER BY` interne empêcherait de conserver l'ex æquo.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > SELECT Nom, Points,
> >        RANK() OVER (ORDER BY Points DESC) AS Rang,
> >        DENSE_RANK() OVER (ORDER BY Points DESC) AS RangDense
> > FROM (VALUES (N'Ada', 90), (N'Lin', 90), (N'Noé', 70)) AS Scores(Nom, Points)
> > ORDER BY Points DESC, Nom;
> > ```
> >
> > `RANK` réserve les positions 1 et 2 aux deux valeurs ex æquo, puis attribue 3 à la suivante. `DENSE_RANK` compte les **valeurs distinctes de points** : 90 est le rang dense 1 et 70 le rang dense 2. On ne peut donc pas substituer ces fonctions sans se demander ce que « rang » signifie pour le métier.

> [!question]- Atelier 15.5 — Retrouver la quantité totale de chaque commande
> **Mission.** Afficher les quinze premières lignes de `Sales.SalesOrderDetail` classées par `SalesOrderID`, puis `SalesOrderDetailID`. Ajouter `UnitesDansCommande`, quantité totale commandée pour chaque `SalesOrderID`, **sans éliminer de lignes**.
>
> **Tests.** Chaque total est au moins égal à `OrderQty` ; il tient compte de **tous les détails de la commande**, pas uniquement des quinze lignes affichées.
>
> > [!tip]- Indice
> > `SUM(OrderQty) OVER (PARTITION BY SalesOrderID)` est calculé avant la limitation finale par `TOP (15)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (15)
> >        SalesOrderID, SalesOrderDetailID, ProductID, OrderQty,
> >        SUM(OrderQty) OVER (PARTITION BY SalesOrderID) AS UnitesDansCommande
> > FROM Sales.SalesOrderDetail
> > ORDER BY SalesOrderID, SalesOrderDetailID;
> > ```
> >
> > `SUM` additionne les quantités **à l'intérieur de la commande**, puis répète ce total sur ses lignes. Un `GROUP BY SalesOrderID` donnerait seulement une ligne par commande et ferait disparaître `SalesOrderDetailID`, qui est demandé dans le rapport.

> [!question]- Atelier 15.6 — Calculer un montant cumulé déterministe
> **Mission.** Afficher les dix premières commandes dans l'ordre `OrderDate`, puis `SalesOrderID`, en montrant `TotalDue` et le **cumul progressif** des montants depuis la première commande.
>
> **Tests.** Le premier cumul vaut le premier `TotalDue` ; chaque cumul suivant égale le précédent plus le montant de la ligne courante (à l'arrondi décimal près). Le classement est stable même si plusieurs commandes ont la même date.
>
> > [!tip]- Indice
> > `SUM(TotalDue) OVER (ORDER BY OrderDate, SalesOrderID ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (10) SalesOrderID, OrderDate, TotalDue,
> >        SUM(TotalDue) OVER (
> >            ORDER BY OrderDate, SalesOrderID
> >            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
> >        ) AS MontantCumule
> > FROM Sales.SalesOrderHeader
> > ORDER BY OrderDate, SalesOrderID;
> > ```
> >
> > `ROWS UNBOUNDED PRECEDING ... CURRENT ROW` définit une addition **ligne par ligne**. Le tri contient `SalesOrderID` afin de donner une position unique aux commandes de même date. Le `ORDER BY` externe impose l'ordre affiché, indépendamment du calcul de la fenêtre.

> [!question]- Atelier 15.7 — Moyenne sur les trois dernières commandes
> **Mission.** Reprendre le tri de l'atelier précédent, mais ajouter la **moyenne des montants de la commande actuelle et des deux commandes précédentes**, sans confondre « commandes » et « jours ».
>
> **Tests.** Le premier résultat est le premier montant ; le deuxième est la moyenne des deux premiers ; dès le troisième, chaque moyenne porte sur trois commandes.
>
> > [!tip]- Indice
> > `AVG(TotalDue)` avec `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (10) SalesOrderID, OrderDate, TotalDue,
> >        AVG(TotalDue) OVER (
> >            ORDER BY OrderDate, SalesOrderID
> >            ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
> >        ) AS MoyenneTroisCommandes
> > FROM Sales.SalesOrderHeader
> > ORDER BY OrderDate, SalesOrderID;
> > ```
> >
> > La fenêtre contient **au plus trois lignes**, donc au début du classement elle n'invente pas de commandes précédentes. `2 PRECEDING` désigne **deux lignes**, pas deux jours ; deux commandes d'une même journée restent deux observations distinctes.

> [!question]- Atelier 15.8 — Retrouver la précédente commande d'un client
> **Mission.** Afficher les vingt premières commandes dans l'ordre `CustomerID`, puis `OrderDate` et `SalesOrderID`. Ajouter une colonne `DatePrecedente` montrant la date de la commande précédente **de ce client**, ou `NULL` lorsqu'il n'y en a pas.
>
> **Tests.** Chaque premier ordre d'un client a `DatePrecedente` à `NULL` ; la date précédente n'appartient jamais à un autre client ; aucune date suivante ne doit précéder la précédente dans le classement.
>
> > [!tip]- Indice
> > `LAG(OrderDate) OVER (PARTITION BY CustomerID ORDER BY OrderDate, SalesOrderID)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (20) CustomerID, SalesOrderID, OrderDate,
> >        LAG(OrderDate) OVER (
> >            PARTITION BY CustomerID
> >            ORDER BY OrderDate, SalesOrderID
> >        ) AS DatePrecedente
> > FROM Sales.SalesOrderHeader
> > ORDER BY CustomerID, OrderDate, SalesOrderID;
> > ```
> >
> > `PARTITION BY CustomerID` empêche de mélanger les chronologies de deux clients. `LAG` renvoie `NULL` au début de chaque partition. Le critère `SalesOrderID` départage les commandes passées à la même date sans supposer un ordre arbitraire.

> [!question]- Atelier 15.9 — Construire un classement client à partir d'un agrégat
> **Mission.** Calculer pour chaque `CustomerID` le nombre de commandes et la somme de `TotalDue`, puis attribuer un rang dense selon la **somme décroissante**, en gardant les clients de montant égal au même rang. Afficher les dix premières lignes avec ces quatre colonnes : `CustomerID`, `NombreCommandes`, `MontantCumuleClient`, `RangMontant`.
>
> **Tests.** Une ligne par client ; rang 1 pour le montant maximal ; les clients de même total portent le même rang. L'ordre final départage les égalités par identifiant. Aucune jointure aux détails ne doit dupliquer les montants.
>
> > [!tip]- Indice
> > Une CTE calcule `COUNT(*)` et `SUM(TotalDue)` **par client** ; applique `DENSE_RANK() OVER (ORDER BY MontantCumuleClient DESC)` sur ces résultats agrégés.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH StatsClients AS (
> >     SELECT CustomerID,
> >            COUNT(*) AS NombreCommandes,
> >            SUM(TotalDue) AS MontantCumuleClient
> >     FROM Sales.SalesOrderHeader
> >     GROUP BY CustomerID
> > )
> > SELECT TOP (10) CustomerID, NombreCommandes,
> >        MontantCumuleClient,
> >        DENSE_RANK() OVER (
> >            ORDER BY MontantCumuleClient DESC
> >        ) AS RangMontant
> > FROM StatsClients
> > ORDER BY MontantCumuleClient DESC, CustomerID;
> > ```
> >
> > L'agrégation réduit d'abord plusieurs commandes à **une ligne par client**. La fonction de fenêtre attribue ensuite un rang aux **clients**, et non aux commandes. On ne place pas `CustomerID` dans `DENSE_RANK` : cela briserait les ex æquo sur le montant. En revanche, le tri final utilise `CustomerID` pour stabiliser l'affichage.

## Autoévaluation et validation

Avant de cocher la validation, tu dois pouvoir expliquer : pourquoi `GROUP BY` et `OVER` ne donnent pas le même nombre de lignes ; pourquoi il faut un tri stable pour `ROW_NUMBER` ; pourquoi `RANK` et `DENSE_RANK` diffèrent ; ce que signifie `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` ; pourquoi la première `LAG` d'un client vaut `NULL` ; et pourquoi une CTE permet de filtrer des numéros de lignes.

- [ ] **Chapitre 15 validé** : neuf ateliers exécutés et expliqués, critères de vérification contrôlés. #suivi-sql-server-lbd

[[Étape 08 - Classer les clients et suivre les commandes|→ Fil rouge : jalon 08]] · [[Projet 05 - Construire un palmarès client et produit|Projet facultatif 05]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]]
