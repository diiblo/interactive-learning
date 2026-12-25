---
title: "Chapitre 06 — Recherches avec IN, BETWEEN, LIKE et NULL"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 6
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 06 — Recherches avec `IN`, `BETWEEN`, `LIKE` et `NULL`

> [!info] Navigation
> [[Chapitre 05 - Combiner des conditions logiques|← Chapitre 05]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Étape 02 - Construire un moteur de recherche du catalogue|Fil rouge →]]

**Mission :** créer les filtres d'un moteur de recherche métier : plusieurs couleurs possibles, tranche de prix, fragment de texte, données absentes et plage de dates.

**Prérequis :** chapitres 01 à 05 : `SELECT`, `FROM`, `WHERE`, comparaisons simples, `AND`, `OR`, parenthèses, `TOP`, `ORDER BY`. Aucune fonction de regroupement, jointure, variable ou table temporaire n'est nécessaire.

**Compétences :** choisir le bon opérateur, expliquer les bornes inclusives de `BETWEEN`, interpréter `%` et `_` dans `LIKE`, repérer correctement les valeurs `NULL`, et rédiger un filtre sur une période de dates comportant une heure.

## 1. `IN` — une valeur parmi une liste de possibilités

La responsable commerciale accepte trois couleurs : `Black`, `Red` et `Silver`. Au chapitre précédent, tu pouvais écrire trois égalités reliées par `OR` :

```sql
WHERE Color = 'Black' OR Color = 'Red' OR Color = 'Silver'
```

`IN` exprime le même choix d'une manière plus courte :

```sql
USE [AdventureWorks2025];

SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color IN ('Black', 'Red', 'Silver')
ORDER BY Color ASC, ProductID ASC;
```

**Lecture :** conserve une ligne si sa valeur `Color` correspond à au moins **une valeur de la liste**. Pour ce cas, `IN (...)` est équivalent à une série de comparaisons `Color = ...` réunies par `OR`.

Ce que `IN` **ne fait pas** :

- Il ne recherche **pas** un fragment de texte dans la couleur ; c'est le rôle de `LIKE`.
- Il ne rend pas toutes les valeurs demandées obligatoires : on ne demande pas au même produit d'avoir trois couleurs.
- Il ne déduplique pas les lignes : `DISTINCT` reste le mécanisme approprié lorsque l'on souhaite supprimer des doublons de résultat.

### Exclure une liste avec `NOT IN`

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color NOT IN ('Black', 'Red')
ORDER BY ProductID ASC;
```

Cette requête recherche les couleurs connues autres que `Black` ou `Red`. **Attention : les produits dont `Color` vaut `NULL` ne sont pas retournés par ce test.** L'explication arrive dans la section consacrée à `NULL`.

> [!warning] Piège avancé à connaître
> Un `NOT IN` dont la liste comprend une valeur `NULL` peut donner un résultat surprenant, voire aucune ligne, en raison de la logique à trois valeurs. Dans nos exercices, **les listes de `NOT IN` ne contiennent jamais `NULL`**. N'écris pas `IN (NULL)` pour détecter les valeurs manquantes.

## 2. `BETWEEN` — un intervalle avec les deux bornes incluses

Un tarif « entre 100 et 500, bornes comprises » se traduit ainsi :

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice BETWEEN 100 AND 500
ORDER BY ListPrice ASC, ProductID ASC;
```

`BETWEEN 100 AND 500` signifie **`ListPrice >= 100 AND ListPrice <= 500`**. Le mot `AND` se trouve **à l'intérieur de l'opérateur BETWEEN**, ne le confonds pas avec une nouvelle condition métier autonome.

| Prix de démonstration | Sélectionné ? | Pourquoi |
|---:|---|---|
| 99.99 | Non | Sous la borne inférieure |
| 100.00 | Oui | Borne inférieure incluse |
| 300.00 | Oui | Dans l'intervalle |
| 500.00 | Oui | Borne supérieure incluse |
| 500.01 | Non | Au-dessus de la borne supérieure |

*Ce tableau illustre l'opérateur et ne prétend pas reproduire cinq lignes AdventureWorks.*

La forme `NOT BETWEEN 100 AND 500` exprime l'exclusion de l'intervalle, pour les valeurs **connues**. Pour des valeurs `NULL`, la comparaison produit généralement un résultat inconnu.

### Un filtre métier combiné

```sql
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color IN ('Black', 'Red')
  AND ListPrice BETWEEN 100 AND 500
ORDER BY ListPrice ASC, ProductID ASC;
```

Ici, **les deux conditions** doivent être satisfaites : une couleur autorisée et un prix dans la tranche. Tout ce qui est utilisé a déjà été expliqué.

## 3. `LIKE` — chercher un motif dans du texte

Pour chercher des noms de produits commençant par `Road`, l'égalité `Name = 'Road'` serait trop restrictive : elle ne correspondrait qu'au texte exact `Road` selon la collation. Avec `LIKE`, on écrit un **motif** :

```sql
SELECT TOP (15) ProductID, Name
FROM Production.Product
WHERE Name LIKE 'Road%'
ORDER BY ProductID ASC;
```

Le caractère `%` signifie **zéro, un ou plusieurs caractères quelconques**. `'Road%'` recherche des noms commençant par `Road`, suivis éventuellement d'autre chose.

### Trois positions du joker `%`

| Motif | Ce qu'il exprime | Exemple illustratif |
|---|---|---|
| `'Road%'` | Commence par `Road` | `Road-150` |
| `'%Bike'` | Se termine par `Bike` | `Mountain Bike` |
| `'%Road%'` | Contient `Road` quelque part | `Sport Road 2` |

*Les noms de la dernière colonne servent uniquement à comprendre la règle, sans garantie qu'ils figurent exactement dans la sauvegarde.*

Tu peux essayer :

```sql
SELECT TOP (10) BusinessEntityID, FirstName, LastName
FROM Person.Person
WHERE LastName LIKE 'Sm%'
ORDER BY LastName ASC, BusinessEntityID ASC;
```

Cela consulte les personnes dont le nom commence par `Sm`, avec un tri déterministe grâce à l'identifiant en deuxième critère. Comme pour ` = `, la sensibilité aux majuscules et aux accents dépend des **règles de collation**.

### Le joker `_` : exactement un caractère

L'underscore `_` représente **un seul caractère** ; il ne remplace pas une séquence de longueur variable.

```sql
-- Motif illustratif sur une colonne réelle.
SELECT TOP (10) BusinessEntityID, FirstName
FROM Person.Person
WHERE FirstName LIKE '_a%'
ORDER BY BusinessEntityID ASC;
```

On cherche des prénoms dont le **deuxième caractère** correspond à `a` (selon la collation). Le premier `_` occupe exactement une position ; `%` accepte ensuite toute longueur.

### Les crochets et les jokers littéraux

SQL Server reconnaît également `[AB]` pour une lettre parmi `A` et `B`, et `[A-C]` pour une plage de lettres selon les règles de collation. Une recherche du caractère `%` lui-même peut utiliser `[%]`, et celle d'un underscore littéral `[_]`.

```sql
-- Recherche de noms contenant un vrai caractère underscore.
SELECT TOP (10) ProductID, Name
FROM Production.Product
WHERE Name LIKE '%[_]%'
ORDER BY ProductID ASC;
```

Il est **normal d'obtenir zéro ligne** si aucun nom de la sauvegarde ne contient ce symbole. Notre objectif est de comprendre la syntaxe, pas de forcer un résultat positif.

## 4. `NULL` — une donnée absente n'est pas une valeur ordinaire

Dans `Production.Product`, certains produits peuvent ne pas avoir de couleur renseignée. SQL Server représente une valeur absente par `NULL`.

À ne **pas** confondre :

- `NULL` : valeur manquante, inconnue ou non applicable.
- `0` : nombre connu, égal à zéro.
- `''` : chaîne de caractères vide.
- `'NULL'` : texte de quatre lettres.

Une comparaison SQL ordinaire à `NULL` ne permet pas de l'identifier :

```sql
-- À ne PAS utiliser pour rechercher les couleurs manquantes.
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color = NULL;
```

Le test ne devient pas « couleur manquante ». Pour détecter ces valeurs, il faut employer la construction dédiée :

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color IS NULL
ORDER BY ProductID ASC;
```

Pour rechercher seulement les produits **avec une couleur renseignée** :

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color IS NOT NULL
ORDER BY ProductID ASC;
```

**Pourquoi ?** La comparaison normale d'une valeur inconnue produit `UNKNOWN`, une troisième possibilité distincte de `TRUE` et `FALSE`. `WHERE` ne garde que les lignes dont la condition est vraie. `IS NULL` et `IS NOT NULL` sont conçus pour traiter explicitement cet état.

### Combiner `NULL` avec une autre recherche

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color IS NULL OR Color = 'Black'
ORDER BY ProductID ASC;
```

Cette requête renvoie les produits dont la couleur est **absente** ou égale à `Black`. Contrairement à `NOT IN`, les valeurs manquantes sont ici **explicitement demandées**.

> [!important] Bonne habitude
> Quand une consigne dit « toutes les lignes sauf les noires **en conservant celles dont la couleur est absente** », pense à un test `IS NULL` explicite. Ne te contente pas de `NOT (Color = 'Black')`.

## 5. Les dates : pourquoi `BETWEEN` peut être piégeux

La colonne `SellStartDate` contient une date, potentiellement accompagnée d'une heure. La requête suivante :

```sql
SELECT ProductID, Name, SellStartDate
FROM Production.Product
WHERE SellStartDate BETWEEN '20130101' AND '20131231'
ORDER BY SellStartDate ASC, ProductID ASC;
```

semble désigner toute l'année 2013. **En réalité**, si des heures sont enregistrées le 31 décembre, la borne supérieure, interprétée au début du jour, risque d'exclure une partie de cette journée.

Pour une période complète, utilise plutôt **une borne de début incluse et la borne du lendemain de la fin exclue** :

```sql
SELECT ProductID, Name, SellStartDate
FROM Production.Product
WHERE SellStartDate >= '20130101'
  AND SellStartDate < '20140101'
ORDER BY SellStartDate ASC, ProductID ASC;
```

Ici, tout instant de 2013 est inclus, tandis que minuit du 1er janvier 2014 est exclu. **Le format non ambigu `YYYYMMDD`** évite les difficultés liées aux conventions locales de saisie. La logique fonctionne également si la colonne ne contient que des dates sans heure.

*Important : `SellStartDate` est le début de commercialisation, pas une date de commande client.*

## 6. Ne pas confondre les opérateurs

| Besoin métier | Opérateur le plus lisible | Exemple |
|---|---|---|
| Valeur exacte | `=` | `Color = 'Black'` |
| Une valeur parmi plusieurs | `IN` | `Color IN ('Black', 'Red')` |
| Prix entre deux bornes incluses | `BETWEEN` | `ListPrice BETWEEN 100 AND 500` |
| Nom commençant par un texte | `LIKE` | `Name LIKE 'Road%'` |
| Couleur absente | `IS NULL` | `Color IS NULL` |
| Couleur renseignée | `IS NOT NULL` | `Color IS NOT NULL` |
| Dates avec des heures | comparaisons `>=` et `<` | `SellStartDate >= '20130101' AND SellStartDate < '20140101'` |

## 7. Ateliers — six recherches de plus en plus complètes

> [!question]- Atelier 06.1 — Plusieurs couleurs, sans répétition du filtre
> **À faire :** afficher `ProductID`, `Name`, `Color`, `ListPrice` pour les produits de couleur `Black`, `Red` **ou** `Silver`, et dont le prix catalogue dépasse zéro. Trier par `Color` puis `ProductID`, tous deux croissants.
>
> **Vérification :** toutes les couleurs figurent dans la liste autorisée ; tous les prix affichés sont strictement positifs.
>
> > [!tip]- Indice
> > Utilise `Color IN (...)` puis `AND ListPrice > 0`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, Color, ListPrice
> > FROM Production.Product
> > WHERE Color IN ('Black', 'Red', 'Silver')
> >   AND ListPrice > 0
> > ORDER BY Color ASC, ProductID ASC;
> > ```
> > `IN` réduit le choix aux trois couleurs tandis que `AND` impose le prix positif à toutes. Un `DISTINCT` serait inutile puisque nous voulons les produits, pas uniquement les valeurs de couleur.

> [!question]- Atelier 06.2 — Une tranche tarifaire fermée
> **À faire :** montrer `ProductID`, `Name`, `ListPrice` pour les prix **de 100 à 500 inclus**, triés par prix croissant puis par identifiant croissant.
>
> **Vérification :** aucun prix inférieur à 100 ni supérieur à 500 ; les prix égaux à une borne sont autorisés.
>
> > [!tip]- Indice
> > `BETWEEN 100 AND 500` comprend les deux bornes.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ListPrice
> > FROM Production.Product
> > WHERE ListPrice BETWEEN 100 AND 500
> > ORDER BY ListPrice ASC, ProductID ASC;
> > ```
> > `BETWEEN` correspond au test conjoint « prix au moins 100 **et** au plus 500 ». Le tri secondaire stabilise les lignes de prix identiques.

> [!question]- Atelier 06.3 — Des noms qui commencent par Road
> **À faire :** afficher les **12 premières** références dont le nom commence par `Road`, avec `ProductID`, `Name`, `ProductNumber`. Trier par `ProductID` croissant.
>
> **Vérification :** au plus 12 lignes ; la colonne `Name` respecte le motif demandé selon la collation.
>
> > [!tip]- Indice
> > `Name LIKE 'Road%'`, puis `TOP (12)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (12) ProductID, Name, ProductNumber
> > FROM Production.Product
> > WHERE Name LIKE 'Road%'
> > ORDER BY ProductID ASC;
> > ```
> > `%` permet d'autres caractères après le préfixe. `TOP` n'est interprétable de manière reproductible que grâce au tri sur `ProductID`.

> [!question]- Atelier 06.4 — Rechercher dans les noms de personnes
> **À faire :** afficher **au plus 15** fiches (`BusinessEntityID`, `FirstName`, `LastName`) dont le nom de famille commence par `Sm`. Trier par `LastName`, puis `BusinessEntityID`, de manière croissante.
>
> **Vérification :** le motif porte sur `LastName` dans `Person.Person` ; le second tri départage les homonymes.
>
> > [!tip]- Indice
> > `WHERE LastName LIKE 'Sm%'` ; ne change pas de table.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (15) BusinessEntityID, FirstName, LastName
> > FROM Person.Person
> > WHERE LastName LIKE 'Sm%'
> > ORDER BY LastName ASC, BusinessEntityID ASC;
> > ```
> > La recherche utilise le **début** du nom, tandis que les deux critères de tri ordonnent les résultats même en présence de plusieurs noms identiques.

> [!question]- Atelier 06.5 — Distinguer une couleur manquante
> **À faire :** afficher `ProductID`, `Name`, `Color` pour les produits dont la couleur est **absente**, par `ProductID` croissant.
>
> **Vérification :** si des lignes sont retournées, `Color` apparaît comme `NULL` ; il ne s'agit ni d'une chaîne vide ni du texte `'NULL'`.
>
> > [!tip]- Indice
> > Écris `Color IS NULL`, jamais `Color = NULL`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, Color
> > FROM Production.Product
> > WHERE Color IS NULL
> > ORDER BY ProductID ASC;
> > ```
> > `IS NULL` est la condition prévue pour identifier les valeurs manquantes. Une égalité ordinaire ne renverrait pas les mêmes lignes.

> [!question]- Atelier 06.6 — Une année de début de vente complète
> **À faire :** rechercher les produits dont `SellStartDate` appartient à **toute l'année 2013**, heures comprises. Afficher `ProductID`, `Name`, `SellStartDate` en triant par date croissante et identifiant croissant. N'utilise pas `BETWEEN` ici.
>
> **Vérification :** une éventuelle date du 31 décembre 2013 à 15 h doit être admissible ; toute date à partir du 1er janvier 2014 est exclue.
>
> > [!tip]- Indice
> > Borne inférieure incluse au 1er janvier 2013, borne supérieure **exclue** au 1er janvier 2014.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, SellStartDate
> > FROM Production.Product
> > WHERE SellStartDate >= '20130101'
> >   AND SellStartDate < '20140101'
> > ORDER BY SellStartDate ASC, ProductID ASC;
> > ```
> > La borne supérieure exclusive préserve **tous les instants** de la dernière journée de 2013. `BETWEEN ... AND '20131231'` pourrait exclure des heures du 31 décembre.

## 8. Diagnostic et tests de compréhension

| Symptôme | Cause probable | Solution |
|---|---|---|
| `LIKE 'Road'` ne trouve pas les noms longs | Absence du joker `%` | Utiliser `'Road%'` ou `'%Road%'` selon l'intention |
| Prix limite absent | Le filtre utilise des bornes strictes | Vérifier si `BETWEEN` ou `>=`/`<=` convient |
| Les couleurs manquantes n'apparaissent pas | Comparaison ordinaire avec `NULL` | Utiliser `IS NULL` explicitement |
| Certaines heures du dernier jour manquent | Borne de fin au début du jour | Passer à la borne du lendemain, exclusive |
| `NOT IN` semble exclure trop de lignes | Présence possible de `NULL` dans l'expression ou la liste | Expliciter `IS NULL` et éviter `NULL` dans la liste |

**Questions rapides :** Quelle différence entre `LIKE 'Road%'` et `LIKE '%Road%'` ? Est-ce que `BETWEEN 100 AND 500` inclut 500 ? Pourquoi `Color = NULL` ne convient-il pas ? Pourquoi préférer une borne de fin exclusive sur une colonne comportant des heures ?

> [!success]- Réponses expliquées
> Un préfixe `Road%` impose `Road` au début ; `%Road%` l'autorise n'importe où. `BETWEEN` inclut 100 et 500. `NULL` représente une valeur inconnue : il faut `IS NULL`. Une borne exclusive au début du lendemain inclut toutes les heures du dernier jour visé.

## 9. Vers une application réelle

Après ce chapitre, tu disposes des filtres essentiels d'une recherche de catalogue. Réalise maintenant [[Étape 02 - Construire un moteur de recherche du catalogue|l'étape 02 du fil rouge]] et, si tu le souhaites, [[Projet 01 - Auditer le catalogue AdventureWorks|le projet facultatif d'audit du catalogue]].

**Documentation officielle :** [IN](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/in-transact-sql?view=sql-server-ver17) · [BETWEEN](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/between-transact-sql?view=sql-server-ver17) · [LIKE](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/like-transact-sql?view=sql-server-ver17) · [NULL et UNKNOWN](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/null-and-unknown-transact-sql?view=sql-server-ver17)

- [x] **Chapitre 06 validé** : six ateliers résolus, et différence entre égalité, motif, intervalle et absence comprise. #suivi-sql-server-lbd ✅ 2026-11-18

**Navigation :** [[Chapitre 05 - Combiner des conditions logiques|← Chapitre 05]] · [[Chapitre 07 - Calculer et transformer des valeurs|Chapitre 07 →]] · [[00 - Sommaire des fondamentaux|Sommaire]]
