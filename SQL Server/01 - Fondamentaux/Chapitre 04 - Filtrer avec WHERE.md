---
title: "Chapitre 04 — Filtrer des lignes avec WHERE"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 4
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 04 — Filtrer des lignes avec `WHERE`

> [!info] Navigation
> [[Chapitre 03 - Trier et limiter les résultats|← Chapitre 03]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 05 - Combiner des conditions logiques|Chapitre 05 →]]

**Mission :** rechercher des produits ou des personnes qui répondent à **un critère précis** dans `AdventureWorks2025`, puis afficher les résultats dans un ordre contrôlé.

**Prérequis réellement utilisés :** `SELECT`, `FROM`, `AS`, `TOP`, `ORDER BY`, tables `Production.Product` et `Person.Person` (chapitres 01 à 03). Aucune jointure ni création de table.

**Compétences visées :** écrire une clause `WHERE`, différencier comparaison de nombres, de chaînes et de dates, distinguer `=` de ` = = `, contrôler les limites et comprendre les lignes absentes de la sortie.

## 1. Une liste n'est pas encore une recherche

Au chapitre 03, tu savais afficher les produits les plus chers. Mais une responsable commerciale ne veut pas toujours **tous** les produits : elle souhaite parfois les produits d'un prix catalogue supérieur à 1 000 unités monétaires, ou les fiches dont la couleur vaut `Black`.

Une requête SQL comporte plusieurs responsabilités :

- `FROM` choisit la **table** dans laquelle lire.
- `WHERE` décide **quelles lignes** sont conservées.
- `SELECT` choisit **quelles colonnes** apparaissent dans le résultat.
- `ORDER BY` décide **dans quel ordre** ces lignes sont affichées.

> [!important] Rien n'est supprimé
> `WHERE` filtre uniquement la **sortie du SELECT**. Il ne supprime aucune ligne de la base. Les commandes qui modifient les données seront enseignées beaucoup plus tard.

### Première recherche : un seuil de prix

```sql
USE [AdventureWorks2025];

SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice > 1000
ORDER BY ListPrice DESC, ProductID ASC;
```

Lis cette requête dans cet ordre :

1. Le contexte est la base `AdventureWorks2025`.
2. SQL Server lit les lignes de `Production.Product`.
3. Il conserve seulement celles pour lesquelles `ListPrice` est **strictement supérieur** à `1000`.
4. Il affiche les trois colonnes demandées et trie les résultats par prix décroissant, puis identifiant croissant.

**Dans SSMS :** observe si toutes les valeurs de `ListPrice` dépassent réellement le seuil. Le nombre de lignes dépend de la sauvegarde installée ; ce n'est pas une constante du cours.

## 2. La place des mots-clés

Le patron courant est :

```sql
SELECT colonne1, colonne2
FROM Schema.Table
WHERE condition
ORDER BY colonne1 ASC;
```

La clause `WHERE` se place **après** `FROM` et **avant** `ORDER BY`. Pour limiter un résultat trié, `TOP` reste juste après `SELECT` :

```sql
SELECT TOP (10) ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice > 1000
ORDER BY ListPrice DESC, ProductID ASC;
```

Cette requête renvoie **au plus dix produits** parmi ceux qui franchissent le seuil, et non dix produits choisis d'abord puis filtrés. L'ordre secondaire sur `ProductID` départage les prix identiques.

> [!warning] SQL n'utilise pas = = 
> Une égalité s'écrit =  en T-SQL. L'opérateur  = = , utilisé dans certains langages de programmation, n'est **pas** un opérateur d'égalité SQL Server. Cette distinction est importante si tu connais déjà C# ou JavaScript.

## 3. Les comparaisons numériques : lire les bornes sans se tromper

| Opérateur | Sens | Exemple de condition | Limite retenue ? |
|---|---|---|---|
| `=` | égal à | `ListPrice = 0` | uniquement zéro |
| `<>` | différent de | `ListPrice <> 0` | tous les nombres sauf zéro |
| `>` | strictement supérieur à | `ListPrice > 1000` | 1000 exclu |
| `>=` | supérieur ou égal à | `ListPrice >= 1000` | 1000 inclus |
| `<` | strictement inférieur à | `ListPrice < 100` | 100 exclu |
| `<=` | inférieur ou égal à | `ListPrice <= 100` | 100 inclus |

> [!tip] Alternative acceptée
> SQL Server accepte aussi `!=` pour « différent de », mais nous utiliserons **`<>`**, plus standard et plus facile à reconnaître dans d'autres SGBDR.

**Compare immédiatement ces deux requêtes :**

```sql
-- À exécuter séparément et à comparer.
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice > 100
ORDER BY ProductID;

SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice >= 100
ORDER BY ProductID;
```

Si un produit coûte exactement 100, il apparaît dans la deuxième requête et pas dans la première. S'il n'en existe aucun, les deux sorties peuvent être identiques : **cela ne rend pas les opérateurs équivalents**.

### Zéro ne signifie pas « donnée manquante »

Dans `Production.Product`, `ListPrice` exprime le prix catalogue. Un prix égal à `0` est un nombre, pas la valeur spéciale `NULL`. La recherche des données manquantes sera traitée au chapitre 06 avec `IS NULL`.

```sql
SELECT TOP (10) ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice = 0
ORDER BY ProductID ASC;
```

Ici, le tri par identifiant rend la sélection des dix premières lignes reproductible. Note que le prix catalogue n'est pas forcément le prix effectivement payé lors d'une vente : **nous interrogeons la colonne disponible**, nous ne tirons pas une conclusion comptable.

## 4. Comparer des chaînes de caractères

Dans SQL Server, une **chaîne littérale** est placée entre apostrophes simples. Il ne faut pas confondre le nom de la colonne `Color` avec la valeur recherchée `'Black'`.

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color = 'Black'
ORDER BY ProductID ASC;
```

- `Color` sans apostrophes : colonne lue dans chaque ligne.
- `'Black'` entre apostrophes : valeur texte utilisée pour la comparaison.
- ` = ` : égalité, pas recherche partielle. Pour rechercher un mot dans un nom, nous utiliserons `LIKE` au chapitre 06.

### Un exemple dans une deuxième table

```sql
SELECT TOP (10) BusinessEntityID, FirstName, LastName, PersonType
FROM Person.Person
WHERE PersonType = 'EM'
ORDER BY BusinessEntityID ASC;
```

`PersonType` est un **code métier**. Le code `EM` désigne les employés dans AdventureWorks. Il faut distinguer la signification d'un code documenté d'une déduction sur le statut réel de chaque personne.

> [!note] Majuscules, minuscules et accents
> Pour les colonnes texte, la manière dont SQL Server compare les caractères dépend de la **collation** (règles de comparaison) de la colonne ou de la base. Ne suppose pas que `'Black'` et `'black'` donneront forcément des résultats différents. Nous n'allons pas modifier la collation dans ce cours débutant.

## 5. Comparer des dates en restant sur une seule condition

La table `Production.Product` possède `SellStartDate` : date de début de commercialisation enregistrée pour un produit. Pour rechercher les débuts de vente au 1er janvier 2013 ou après :

```sql
SELECT TOP (10) ProductID, Name, SellStartDate
FROM Production.Product
WHERE SellStartDate >= '20130101'
ORDER BY SellStartDate ASC, ProductID ASC;
```

Le format de chaîne `YYYYMMDD` utilisé dans cette comparaison est peu ambigu pour les conversions usuelles en date/heure SQL Server. Nous ne confondons pas **date de début de commercialisation** et **date de commande**.

**Limite importante :** si `SellStartDate` comporte une heure, une borne écrite comme `'20130101'` correspond au début de cette journée. Pour exprimer une période complète avec une borne de fin, le chapitre 06 montrera comment éviter les pièges d'heures.

## 6. Ce que `WHERE` ne garantit pas

- Si aucune ligne ne satisfait la condition, la requête réussit mais affiche **zéro ligne**.
- Sans `ORDER BY`, l'ordre **n'est pas garanti**, même après un filtre.
- Avec `TOP`, le nombre de lignes est un **maximum**, pas une promesse de quantité.
- Une comparaison à `NULL` ne se fait pas avec ` = ` ou `<>` : ce sera expliqué explicitement au chapitre 06.
- Une condition isolée ne suffit pas pour exprimer « deux contraintes à la fois » : `AND` et `OR` arrivent au chapitre 05.

## 7. Ateliers guidés — une seule condition par requête

Résous chaque atelier avant d'ouvrir son corrigé. Les colonnes réelles et le tri sont spécifiés pour pouvoir contrôler la solution dans SSMS sans inventer le nombre d'enregistrements de la sauvegarde.

> [!question]- Atelier 04.1 — Détecter les produits au prix élevé
> **Contexte :** la responsable des achats veut voir les références dont le prix catalogue dépasse strictement 1 000.
>
> **À faire :** afficher `ProductID`, `Name`, `ListPrice`, du plus cher au moins cher, puis `ProductID` croissant.
>
> **Vérification :** trois colonnes ; chaque prix est **strictement supérieur à 1000** ; ordre décroissant des prix avec ex æquo départagés.
>
> > [!tip]- Indice
> > Place la comparaison sur `ListPrice` après `FROM`, puis deux colonnes dans `ORDER BY`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ListPrice
> > FROM Production.Product
> > WHERE ListPrice > 1000
> > ORDER BY ListPrice DESC, ProductID ASC;
> > ```
> > `WHERE` sélectionne les produits qui dépassent le seuil, **sans inclure** un éventuel prix de 1 000. Le tri intervient sur le résultat filtré. Aucun nombre exact de lignes n'est présumé.

> [!question]- Atelier 04.2 — Isoler une couleur précise
> **Contexte :** l'équipe catalogue demande la liste de toutes les références enregistrées en `Black`.
>
> **À faire :** afficher `ProductID`, `Name`, `Color` et ordonner par `ProductID` croissant.
>
> **Vérification :** la colonne `Color` vaut `'Black'` pour toutes les lignes retournées, en tenant compte des règles de collation.
>
> > [!tip]- Indice
> > La valeur texte doit être écrite entre apostrophes simples : `'Black'`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, Color
> > FROM Production.Product
> > WHERE Color = 'Black'
> > ORDER BY ProductID ASC;
> > ```
> > Le nom de colonne n'est pas une chaîne littérale ; `'Black'` est la valeur comparée. Un produit sans couleur renseignée n'est pas sélectionné par cette égalité.

> [!question]- Atelier 04.3 — Examiner les prix catalogue à zéro
> **Contexte :** certains articles peuvent figurer au catalogue avec un prix nul. On veut consulter les premières références concernées.
>
> **À faire :** afficher **au plus 10** lignes (`ProductID`, `Name`, `ListPrice`) pour lesquelles le prix est exactement zéro, par identifiant croissant.
>
> **Vérification :** zéro n'est pas une valeur manquante ; toutes les lignes affichées valent 0 et le total est au plus dix.
>
> > [!tip]- Indice
> > Combine `TOP (10)` avec `WHERE ListPrice = 0`, puis un tri sur l'identifiant.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (10) ProductID, Name, ListPrice
> > FROM Production.Product
> > WHERE ListPrice = 0
> > ORDER BY ProductID ASC;
> > ```
> > Le filtre retient **l'égalité** à zéro ; `TOP` plafonne la sortie et `ORDER BY` fixe les premiers produits selon une clé unique.

> [!question]- Atelier 04.4 — Consulter les fiches d'employés
> **Contexte :** le service RH souhaite les dix premières fiches marquées comme employés dans `Person.Person`.
>
> **À faire :** afficher `BusinessEntityID`, `FirstName`, `LastName`, `PersonType` pour `PersonType = 'EM'`, par identifiant croissant, au plus dix lignes.
>
> **Vérification :** `PersonType` vaut `EM` sur chaque ligne ; aucune colonne d'une autre table n'est nécessaire.
>
> > [!tip]- Indice
> > Filtre `PersonType` dans `Person.Person` ; limite avec `TOP (10)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (10) BusinessEntityID, FirstName, LastName, PersonType
> > FROM Person.Person
> > WHERE PersonType = 'EM'
> > ORDER BY BusinessEntityID ASC;
> > ```
> > Le code `EM` est comparé comme **texte**, et le tri de la clé métier donne une sélection stable. Une requête à une seule table suffit.

> [!question]- Atelier 04.5 — Repérer des dates de commercialisation
> **Contexte :** l'équipe produit recherche les références commercialisées à partir du 1er janvier 2013.
>
> **À faire :** afficher **au plus 10** lignes (`ProductID`, `Name`, `SellStartDate`), avec la borne **incluse** et un tri par date ascendante puis identifiant ascendant.
>
> **Vérification :** les dates affichées ne précèdent pas le 1er janvier 2013 ; si aucune ligne ne convient, une grille vide est un résultat valide.
>
> > [!tip]- Indice
> > Opérateur `>=` et chaîne de date `'20130101'`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (10) ProductID, Name, SellStartDate
> > FROM Production.Product
> > WHERE SellStartDate >= '20130101'
> > ORDER BY SellStartDate ASC, ProductID ASC;
> > ```
> > `>=` inclut la date au seuil. Le second critère de tri tranche les égalités de date ; `TOP` s'applique à cette liste déjà filtrée.

## 8. Diagnostics et questions de contrôle

| Symptôme | Cause possible | Correction |
|---|---|---|
| `Incorrect syntax near '='` | Copie d'une syntaxe d'un autre langage, ou clause mal placée | Employer `=` dans `WHERE`, après `FROM` |
| Aucun produit n'apparaît | Aucun enregistrement ne correspond à la condition | Contrôler la condition sans inventer de lignes |
| L'ordre change à chaque exécution | Absence de `ORDER BY` | Trier explicitement, idéalement sur une clé unique en dernier |
| Erreur de nom de colonne | Colonne prise dans la mauvaise table | Vérifier `Production.Product` ou `Person.Person` dans SSMS |

**À expliquer sans lire :** Pourquoi faut-il écrire `WHERE ListPrice >= 1000` et non `WHERE ListPrice > 1000` si le seuil lui-même doit apparaître ? Pourquoi `'Black'` a-t-il des apostrophes alors que `Color` n'en a pas ? Peut-on garantir le nombre de lignes sans exécuter la requête ?

> [!success]- Réponses rapides
> Le comparateur `>=` inclut la borne de 1 000 ; `>` l'exclut. `'Black'` est une chaîne littérale, alors que `Color` identifie une colonne. Le nombre effectif de lignes dépend de la sauvegarde restaurée et du filtre.

## 9. Références utilisées

- [Microsoft Learn — Opérateurs de comparaison T-SQL](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/comparison-operators-transact-sql?view=sql-server-ver17)
- [Microsoft Learn — Condition de recherche WHERE](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/search-condition-transact-sql?view=sql-server-ver17)

- [x] **Chapitre 04 validé** : cinq ateliers réussis et comparaisons de types comprises. #suivi-sql-server-lbd ✅ 2026-11-18

**Suite :** [[Chapitre 05 - Combiner des conditions logiques|Combiner plusieurs critères →]]
