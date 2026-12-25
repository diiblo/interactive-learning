---
title: "Chapitre 03 — Trier et limiter les résultats"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 3
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 03 — Trier et limiter les résultats

> [!info] Navigation
> [[Chapitre 02 - Lire des données avec SELECT|← Chapitre 02]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** produire des listes métier ordonnées, sélectionner les premiers résultats de manière reproductible et créer des pages de produits sur AdventureWorks2025.

**Prérequis :** chapitres 01 et 02 : `USE`, `SELECT`, `FROM`, colonnes, alias, table `Production.Product`.

**Ce que tu vas apprendre :** `ORDER BY`, `ASC`, `DESC`, tris multiples et ex æquo, `DISTINCT`, `TOP (n)`, `OFFSET ... FETCH NEXT ... ROWS ONLY`.

## 1. Pourquoi un affichage brut ne suffit pas

La responsable des ventes te demande quatre vues : les produits les plus chers, les références sans répétition, les cinq premières lignes d'un classement et la deuxième page du catalogue. Jusqu'ici, `SELECT` ne décide **pas** de l'ordre des lignes : SQL Server peut les retourner différemment selon son plan de lecture.

Un résultat d'analyse doit donc rendre son **ordre explicite**, surtout si l'on souhaite comparer des captures ou paginer une liste.

## 2. `ORDER BY` : ordonner le catalogue

```sql
USE [AdventureWorks2025];
SELECT ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ListPrice ASC;
```

`ORDER BY` classe les lignes de la grille. `ASC` signifie croissant : ici, les prix catalogue faibles apparaissent avant les prix élevés. **Cela ne modifie pas les valeurs dans la table**.

Pour afficher les plus chers d'abord :

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ListPrice DESC;
```

`DESC` signifie décroissant. `ASC` est l'ordre par défaut, mais le préciser aide à lire la requête.

**Attention aux ex æquo :** deux produits peuvent avoir le même `ListPrice`. SQL Server ne garantit pas leur ordre relatif lorsque le prix est le seul critère. Un classement destiné à être reproduit exige un **second critère**.

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ListPrice DESC, ProductID ASC;
```

Le moteur compare d'abord `ListPrice`. Si deux valeurs sont égales, il compare `ProductID`. Comme `ProductID` est l'identifiant unique de la table, le résultat possède un ordre total pour le même état de la base. C'est la base d'une pagination fiable.

> [!tip] Vraie habitude professionnelle
> Pour des résultats reproductibles, **termine ton tri par une colonne unique**, lorsque c'est possible. Un simple tri par nom ou par prix ne suffit pas à départager les égalités.

### Trier par nom et identifiant

```sql
SELECT ProductID, Name
FROM Production.Product
ORDER BY Name ASC, ProductID ASC;
```

L'ordre des caractères peut dépendre de la **collation** de SQL Server. Nous n'inventons donc pas une liste de « premiers noms » qui prétendrait être vraie sur toutes les installations : exécute ce tri dans ton instance et observe les résultats.

## 3. `DISTINCT` : retirer les répétitions du résultat

Regarde la colonne `Color` de `Production.Product`. Plusieurs produits peuvent porter la même valeur (et certains n'en ont pas : `NULL`).

```sql
SELECT Color
FROM Production.Product;
```

L'affichage peut contenir des répétitions. Pour obtenir **une occurrence par valeur distincte** :

```sql
SELECT DISTINCT Color
FROM Production.Product
ORDER BY Color ASC;
```

`DISTINCT` s'applique au résultat retourné : il ne supprime **aucune ligne de la table**. Plusieurs produits sans couleur renseignée aboutissent à **une seule ligne `NULL`** dans ce résultat distinct, si ces valeurs existent.

### `DISTINCT` avec plusieurs colonnes

```sql
SELECT DISTINCT Color, Size
FROM Production.Product;
```

Cela signifie « toutes les **combinaisons distinctes** de `Color` et `Size` », et non « une liste unique de couleurs ». Deux lignes peuvent partager une couleur mais différer par taille et donc rester toutes les deux.

> [!warning] Mélanger `DISTINCT` et `ORDER BY`
> Avec `SELECT DISTINCT`, SQL Server impose que les éléments utilisés dans `ORDER BY` figurent dans la liste des expressions sélectionnées. Une requête `SELECT DISTINCT Color ... ORDER BY ProductID` n'est pas valide si `ProductID` n'est pas sélectionné ; préfère trier par `Color` pour ce résultat.

## 4. `TOP` : ne garder que les premières lignes d'un classement

```sql
SELECT TOP (5) ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ListPrice DESC, ProductID ASC;
```

`TOP (5)` limite la sortie à **au plus cinq lignes**. Ici, grâce au tri, ces lignes correspondent aux cinq premiers produits du classement défini par prix décroissant, puis identifiant croissant. Sans `ORDER BY`, la notion de « cinq premiers » serait arbitraire.

**Différence fondamentale :** `DISTINCT` retire des répétitions de valeurs, tandis que `TOP` limite un **nombre** de lignes. Aucun des deux ne supprime des produits dans la table.

Nous n'utilisons pas encore `TOP ... WITH TIES` ni `TOP ... PERCENT` : ce sont des variantes à étudier une fois le mécanisme principal assimilé.

## 5. Pagination : `OFFSET` et `FETCH NEXT`

Sur une application, afficher 500 produits d'un seul bloc n'est pas pratique. Il est souvent préférable d'afficher **cinq lignes par page**. Pour récupérer la première page :

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ProductID ASC
OFFSET 0 ROWS FETCH NEXT 5 ROWS ONLY;
```

Explication ligne par ligne :

- `ORDER BY ProductID ASC` construit un ordre stable à partir de l'identifiant unique ;
- `OFFSET 0 ROWS` ne saute aucune ligne du classement ;
- `FETCH NEXT 5 ROWS ONLY` demande les cinq lignes suivantes.

La **deuxième page** saute les cinq premières lignes :

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ProductID ASC
OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY;
```

La **troisième page** saute dix lignes. Avec une taille de page de cinq, pour la page numérotée `p` (en commençant à 1), on saute `(p - 1) × 5` lignes. Si la table ne contient pas assez de lignes, une page peut être plus courte ou vide.

> [!warning] Deux précisions importantes
> `OFFSET ... FETCH` exige une clause `ORDER BY`. Ne combine **pas** `TOP` et `OFFSET ... FETCH` dans le **même SELECT**. Si la base change entre deux requêtes de pagination, même un ordre stable ne suffit pas à garantir qu'aucune ligne n'a été ajoutée ou décalée : pour une application, ce risque doit être pris en compte.

### Vérifier une page sans inventer son contenu

Les requêtes des pages 1 et 2 doivent renvoyer **au plus cinq produits chacune**, avec **aucun `ProductID` commun** si la table ne change pas entre les deux lectures. Il est possible de les comparer visuellement par identifiant. Nous n'annonçons aucun identifiant exact sans exécuter la sauvegarde.

## 6. Ateliers : entraîner les mécanismes séparément

Chaque activité porte sur les tables de référence **en lecture seule**. Dans tes tests, distingue le nombre de lignes *demandé* et les valeurs réellement présentes dans la sauvegarde.

> [!question]- Atelier 03.1 — Un tarif du plus cher au moins cher
> **À faire :** Affiche `ProductID`, `Name` et `ListPrice` pour **tous** les produits, en commençant par le prix le plus élevé. Si plusieurs produits ont le même prix, place d'abord le plus petit `ProductID`.
>
> **Vérification :** Trois colonnes ; prix non croissants d'une ligne à l'autre ; égalités départagées par identifiant croissant.
>
> > [!tip]- Indice facultatif
> > Deux critères dans `ORDER BY` : un prix décroissant, puis un identifiant croissant.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ListPrice
> > FROM Production.Product
> > ORDER BY ListPrice DESC, ProductID ASC;
> > ```
> >
> > **Pourquoi cela fonctionne :** Le premier critère donne la priorité au prix fort. Le second départage les prix identiques avec un identifiant unique, rendant l'ordre reproductible.

> [!question]- Atelier 03.2 — Une palette sans doublons
> **À faire :** Écris une requête qui affiche **une seule fois** chaque valeur de `Color` présente dans `Production.Product`, dans l'ordre alphabétique, y compris l'éventuelle valeur `NULL`.
>
> **Vérification :** Une seule colonne `Color`. Chaque couleur renseignée apparaît au plus une fois ; s'il existe des valeurs manquantes, une unique ligne `NULL` apparaît.
>
> > [!tip]- Indice facultatif
> > `DISTINCT` porte sur la liste de colonnes de `SELECT` ; trie sur la colonne affichée.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT DISTINCT Color
> > FROM Production.Product
> > ORDER BY Color ASC;
> > ```
> >
> > **Pourquoi cela fonctionne :** `DISTINCT` déduplique les valeurs de la sortie, puis `ORDER BY` ordonne ce jeu. Aucun `ProductID` n'est requis ni autorisé pour trier cette projection distincte s'il n'est pas sélectionné.

> [!question]- Atelier 03.3 — Les huit références premium
> **À faire :** Affiche **au plus huit produits** classés du prix catalogue le plus élevé au plus bas, puis de l'identifiant le plus petit au plus grand. Montre `ProductID`, `ProductNumber`, `Name` et `ListPrice`.
>
> **Vérification :** Au plus huit lignes (huit si la sauvegarde contient suffisamment de produits), quatre colonnes et un ordre stable. La première ligne a un prix qui n'est inférieur à aucun des sept suivants.
>
> > [!tip]- Indice facultatif
> > `TOP (8)` limite le résultat ; `ORDER BY ListPrice DESC, ProductID ASC` détermine quels articles sont retenus.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (8) ProductID, ProductNumber, Name, ListPrice
> > FROM Production.Product
> > ORDER BY ListPrice DESC, ProductID ASC;
> > ```
> >
> > **Pourquoi cela fonctionne :** `TOP` seul ne sélectionnerait pas des produits nécessairement chers. L'association au tri décroissant et à la clé unique rend le classement interprétable et stable.

> [!question]- Atelier 03.4 — Deux pages de catalogue sans chevauchement
> **À faire :** Écris **deux requêtes distinctes** qui affichent `ProductID` et `Name`, cinq lignes par page, en triant par identifiant croissant : l'une pour la page 1, l'autre pour la page 2.
>
> **Vérification :** Au plus cinq lignes par requête ; pour une base inchangée ayant au moins dix produits, exactement cinq par page et aucun identifiant partagé entre les deux. La première page utilise `OFFSET 0`, la deuxième `OFFSET 5`.
>
> > [!tip]- Indice facultatif
> > La taille est fixée par `FETCH NEXT 5 ROWS ONLY` ; seuls les nombres après `OFFSET` changent.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > -- Page 1.
> > SELECT ProductID, Name
> > FROM Production.Product
> > ORDER BY ProductID ASC
> > OFFSET 0 ROWS FETCH NEXT 5 ROWS ONLY;
> > 
> > -- Page 2.
> > SELECT ProductID, Name
> > FROM Production.Product
> > ORDER BY ProductID ASC
> > OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY;
> > ```
> >
> > **Pourquoi cela fonctionne :** Le tri par identifiant unique définit l'ordre commun aux deux pages. La seconde saute les cinq premières positions du même classement ; elle n'utilise pas `TOP`.

## 7. Diagnostiquer ses erreurs

| Problème | Pourquoi | Réflexe |
|---|---|---|
| Les résultats changent d'ordre | Pas de clause `ORDER BY`, ou des ex æquo non départagés | Ajouter une clé unique en dernier critère |
| Le tableau des couleurs contient encore plusieurs lignes similaires | `DISTINCT` porte sur plusieurs colonnes différentes | Sélectionner seulement la valeur dont tu veux les occurrences uniques |
| La liste des produits les plus chers paraît aléatoire | `TOP` a été utilisé sans classement | Associer `TOP` à `ORDER BY` |
| Une requête de page échoue | `FETCH` est utilisé sans `ORDER BY` | Placer le tri avant `OFFSET ... FETCH` |
| Une requête refuse `TOP` avec `OFFSET` | Les deux constructions ont été mélangées au même niveau | Choisir soit `TOP`, soit la pagination |

## 8. Questions de compréhension

1. Pourquoi `ORDER BY ListPrice DESC` ne garantit-il pas l'ordre entre deux produits de même prix ?
2. Est-ce qu'un `SELECT DISTINCT Color, Size` garantit une seule ligne par couleur ?
3. Pourquoi le tri est-il indispensable avant `TOP (8)` pour trouver les plus chers ?
4. Quelle valeur de `OFFSET` faut-il pour la troisième page de cinq produits ?

> [!success]- Réponses expliquées
> 1. Le premier critère ne départage pas les ex æquo ; `ProductID ASC` résout ce problème. 2. Non : il déduplique chaque couple couleur-taille. 3. Sans `ORDER BY`, la sélection des huit lignes n'a pas de sens métier déterministe. 4. Dix lignes : les pages 1 et 2 couvrent chacune cinq positions.

## 9. Appliquer dans un livrable professionnel

Le chapitre 03 débloque [[Étape 01 - Construire une vitrine AdventureWorks|la première étape du fil rouge]] : une vitrine de produits et un petit répertoire de personnes, construits **uniquement à partir d'AdventureWorks2025**.

- [x] **Chapitre 03 validé** : les quatre exercices sont réussis, dont la pagination à ordre stable. #suivi-sql-server-lbd ✅ 2026-11-18

**Navigation :** [[Chapitre 02 - Lire des données avec SELECT|← Chapitre 02]] · [[Étape 01 - Construire une vitrine AdventureWorks|Fil rouge →]]
