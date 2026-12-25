---
title: "Chapitre 08 — Regrouper et résumer les données"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 8
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 08 — Regrouper et résumer les données

> [!info] Navigation
> [[Chapitre 07 - Calculer et transformer des valeurs|← Chapitre 07]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Étape 03 - Construire les indicateurs du catalogue|Fil rouge →]]

**Mission :** transformer les lignes individuelles du catalogue AdventureWorks2025 en **indicateurs métier**, sans confondre produits référencés, produits tarifés et ventes réalisées.

**Prérequis :** chapitres 01–07 : `SELECT`, `WHERE`, `ORDER BY`, `DISTINCT`, filtres et calculs ; `COALESCE` pour une couleur absente. Nous ne faisons encore **aucune jointure**, et nous ne prétendons pas analyser des commandes : la source étudiée reste `Production.Product` et `Person.Person`.

**Objectifs :** maîtriser `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, comprendre les différences entre `WHERE` et `HAVING`, regrouper sur une ou plusieurs colonnes, et vérifier le sens des chiffres obtenus.

## 1. D'une liste de lignes à un seul indicateur

Jusqu'ici, une requête renvoyait une ligne par produit ou par personne. Une **fonction d'agrégation** résume plusieurs valeurs en un seul résultat, ou en un résultat par groupe.

```sql
USE [AdventureWorks2025];

SELECT COUNT(*) AS NombreProduits
FROM Production.Product;
```

`COUNT(*)` compte les **lignes** de la table, sans se soucier de valeurs `NULL` dans les colonnes. Le résultat représente des **fiches produits** ; il n'indique ni stock disponible, ni quantité commandée, ni total des ventes.

La nuance est importante :

```sql
SELECT COUNT(*) AS NombreProduits,
       COUNT(Color) AS CouleursRenseignees,
       COUNT(DISTINCT Color) AS CouleursDifferentes
FROM Production.Product;
```

- `COUNT(*)` : toutes les fiches produits.
- `COUNT(Color)` : uniquement les fiches dont `Color` n'est pas `NULL`.
- `COUNT(DISTINCT Color)` : les **valeurs de couleur différentes** et non `NULL`. Une couleur utilisée par 200 produits ne compte qu'une fois ici.

Sans `GROUP BY`, cette requête retourne **une ligne**. Même si les quantités exactes varient selon la sauvegarde, ces relations sont vérifiables : `CouleursDifferentes` ne peut pas être supérieur à `CouleursRenseignees`, elle-même jamais supérieure à `NombreProduits`.

> [!important] Les agrégats et les valeurs absentes
> `COUNT(*)` compte les lignes. `COUNT(colonne)`, `SUM(colonne)`, `AVG(colonne)`, `MIN(colonne)` et `MAX(colonne)` ignorent les `NULL` de la colonne calculée. Pour les calculs sur un groupe ne contenant **aucune valeur non `NULL`**, l'agrégat numérique renvoie `NULL` (alors que `COUNT(colonne)` renvoie zéro).

## 2. Calculer total, moyenne, minimum et maximum

```sql
SELECT MIN(ListPrice) AS PrixCatalogueMinimum,
       MAX(ListPrice) AS PrixCatalogueMaximum,
       AVG(ListPrice) AS PrixCatalogueMoyen,
       SUM(ListPrice) AS SommeDesPrixCatalogue
FROM Production.Product
WHERE ListPrice > 0;
```

**Interprétation correcte :** le filtre enlève les produits de prix nul et les calculs se font **sur les fiches restantes**. `AVG(ListPrice)` fournit le prix catalogue moyen de ces produits. `SUM(ListPrice)` additionne leurs tarifs de catalogue, **un tarif par fiche** : ce montant n'est **pas** un chiffre d'affaires, faute de quantités vendues et de commandes.

La moyenne est sensible aux produits chers ; le minimum et le maximum ne racontent pas la répartition complète. Au chapitre 15, les fonctions de fenêtre permettront d'aller plus loin.

### Garder une présentation lisible

```sql
SELECT COUNT(*) AS ProduitsTarifes,
       CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen,
       MIN(ListPrice) AS PrixMinimum,
       MAX(ListPrice) AS PrixMaximum
FROM Production.Product
WHERE ListPrice > 0;
```

`AVG` fournit une moyenne numérique ; `ROUND` l'arrondit et `CAST` contrôle deux décimales, comme au chapitre 07. Cette transformation reste en lecture seule.

## 3. `WHERE` : sélectionner les lignes AVANT le calcul

Deux questions conduisent à deux résultats différents :

```sql
-- Toutes les fiches produits, quel que soit leur tarif.
SELECT COUNT(*) AS TousLesProduits
FROM Production.Product;

-- Seulement les fiches dont le prix catalogue est positif.
SELECT COUNT(*) AS ProduitsTarifes
FROM Production.Product
WHERE ListPrice > 0;
```

Le premier calcul compte tous les produits. Le second compte uniquement les lignes ayant passé `WHERE`. **Le filtre s'applique avant l'agrégation**, d'où la possibilité de calculer une moyenne pertinente uniquement pour une catégorie de produits.

Il n'est **pas** correct d'utiliser une fonction d'agrégation directement dans `WHERE` pour filtrer des groupes : cela relève de `HAVING`, présenté plus bas.

## 4. `GROUP BY` : une ligne par catégorie

L'équipe souhaite connaître le nombre de produits par couleur :

```sql
SELECT Color,
       COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY Color
ORDER BY Color ASC;
```

**Ce qui se passe :** SQL Server regroupe les fiches qui partagent la même valeur de `Color`, puis `COUNT(*)` compte les lignes de chaque groupe. Les produits de couleur `NULL` forment **un seul groupe** de valeurs absentes. `GROUP BY` ne trie pas automatiquement : le `ORDER BY` final précise l'ordre d'affichage.

Dans un `SELECT` avec `GROUP BY`, les colonnes non agrégées affichées doivent être **regroupées**. Cette requête serait incorrecte :

```sql
-- Exemple volontairement invalide : Name n'est ni agrégé ni dans GROUP BY.
-- SELECT Color, Name, COUNT(*) FROM Production.Product GROUP BY Color;
```

Pourquoi ? Un groupe de couleur peut contenir des dizaines de noms différents ; SQL Server ne saurait lequel afficher en face du groupe.

### Rendre le groupe des couleurs absentes lisible

```sql
SELECT COALESCE(Color, N'Non renseignée') AS Couleur,
       COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY COALESCE(Color, N'Non renseignée')
ORDER BY Couleur ASC;
```

Nous regroupons sur **la même expression** que celle utilisée pour afficher la catégorie. Si la valeur de remplacement existe déjà comme véritable couleur, cette technique fusionnerait les deux catégories : sur notre jeu d'étude, vérifier d'abord ce risque selon les données. Si l'on veut garantir la distinction sans hypothèse, regrouper par `Color` brut et afficher `COALESCE(Color, ...)` après regroupement :

```sql
SELECT COALESCE(Color, N'Non renseignée') AS Couleur,
       COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY Color
ORDER BY Couleur ASC;
```

Dans ce dernier cas, le regroupement conserve les catégories brutes distinctes, **mais deux groupes pourraient avoir le même libellé affiché** si une couleur réelle se nommait `Non renseignée`. C'est une limite de présentation à signaler dans le compte rendu.

## 5. Regrouper plusieurs colonnes

`Person.Person` contient une colonne `PersonType` identifiant la catégorie d'une personne (par exemple `EM` pour employé). On peut compter ces catégories sans connaître les noms individuels :

```sql
SELECT PersonType,
       COUNT(*) AS NombrePersonnes
FROM Person.Person
GROUP BY PersonType
ORDER BY PersonType ASC;
```

Avec **deux** colonnes dans `GROUP BY`, chaque combinaison distincte devient un groupe. Dans `Production.Product`, `FinishedGoodsFlag` est un indicateur de produit fini ; il ne représente pas un stock disponible :

```sql
SELECT Color,
       FinishedGoodsFlag,
       COUNT(*) AS NombreProduits
FROM Production.Product
GROUP BY Color, FinishedGoodsFlag
ORDER BY Color ASC, FinishedGoodsFlag ASC;
```

Chaque ligne résume une combinaison **couleur + indicateur de produit fini**. Cette approche peut donner des groupes à effectif faible ou nul, selon les données présentes ; SQL Server ne crée pas de groupe pour une combinaison totalement absente.

## 6. `HAVING` : filtrer les groupes APRÈS leur calcul

Question métier : « Quelles couleurs correspondent à **au moins 10 produits référencés** de prix strictement positif ? »

```sql
SELECT Color,
       COUNT(*) AS NombreProduits
FROM Production.Product
WHERE ListPrice > 0
GROUP BY Color
HAVING COUNT(*) >= 10
ORDER BY NombreProduits DESC, Color ASC;
```

Lisons la requête dans son ordre logique :

1. `FROM` désigne `Production.Product`.
2. `WHERE` ne garde que les **lignes** au tarif positif.
3. `GROUP BY Color` forme les groupes de couleur (dont éventuellement `NULL`).
4. `HAVING COUNT(*) >= 10` conserve seulement les **groupes** d'au moins dix fiches retenues.
5. `SELECT` choisit les informations à présenter.
6. `ORDER BY` classe les groupes, avec un critère secondaire de stabilité.

**Différence cruciale :** `WHERE ListPrice > 0` ne peut pas être remplacé par `HAVING COUNT(*) > 0` : ces deux conditions ne parlent pas de la même chose. Et `WHERE COUNT(*) >= 10` est une forme invalide, car le nombre d'un groupe n'existe pas encore au moment du filtrage des lignes.

Un autre usage de `HAVING` consiste à filtrer les groupes selon une moyenne :

```sql
SELECT PersonType,
       COUNT(*) AS NombrePersonnes
FROM Person.Person
GROUP BY PersonType
HAVING COUNT(*) >= 20
ORDER BY NombrePersonnes DESC, PersonType ASC;
```

Ce seuil est un **critère d'analyse**, non une garantie que la sauvegarde contient telle ou telle catégorie.

## 7. Classer les groupes et repérer les pièges

Un tableau d'indicateurs doit pouvoir répondre à trois questions : « quoi a été compté ? », « sur quelles lignes ? » et « quel groupe a été écarté ? ».

| Besoin | SQL à privilégier | Pourquoi |
|---|---|---|
| Nombre total de fiches | `COUNT(*)` | Compte toutes les lignes |
| Nombre de couleurs connues | `COUNT(Color)` | Ignore les couleurs `NULL` |
| Nombre de couleurs différentes connues | `COUNT(DISTINCT Color)` | Compte les catégories distinctes non `NULL` |
| Prix moyen des produits tarifés | `AVG(ListPrice)` avec `WHERE ListPrice > 0` | Évite de mélanger prix nul et tarif positif |
| Une ligne par catégorie | `GROUP BY Color` | Produit un résultat par groupe |
| Couleurs ayant au moins 10 références | `HAVING COUNT(*) >= 10` | Filtre après le regroupement |
| Groupes les plus nombreux | `ORDER BY COUNT(*) DESC` | Classe le résultat agrégé |

> [!warning] Pas encore du reporting des ventes
> Cette partie ne contient aucune requête de commande, de facture, de transaction réelle ni de quantité vendue. « Somme des prix catalogue » ne signifie pas « chiffre d'affaires ». Nous étudierons les jointures puis les tables `Sales` dans la prochaine partie.

## 8. Ateliers — huit indicateurs progressivement construits
> [!question]- Atelier 08.1 — Compter ce qui est connu et inconnu
> **À faire :** Depuis `Production.Product`, afficher sur **une seule ligne** : `NombreProduits` (toutes les fiches), `CouleursRenseignees` (couleurs non `NULL`) et `CouleursDifferentes` (couleurs distinctes non `NULL`).
>
> **Vérification :** Une seule ligne avec trois colonnes ; `CouleursDifferentes ≤ CouleursRenseignees ≤ NombreProduits`.
>
> > [!tip]- Indice
> > Répartis les calculs entre `COUNT(*)`, `COUNT(Color)` et `COUNT(DISTINCT Color)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT COUNT(*) AS NombreProduits,
> >        COUNT(Color) AS CouleursRenseignees,
> >        COUNT(DISTINCT Color) AS CouleursDifferentes
> > FROM Production.Product;
> > ```
> >
> > `COUNT(*)` compte toutes les fiches, `COUNT(Color)` ignore les valeurs manquantes, `COUNT(DISTINCT Color)` compte les noms de couleurs uniques et renseignées. Les trois résultats proviennent d'une même table et ne nécessitent pas de regroupement.

> [!question]- Atelier 08.2 — Évaluer les prix réellement renseignés
> **À faire :** Pour les produits dont `ListPrice` est **strictement positif**, produire une **ligne** avec `ProduitsTarifes`, `PrixMinimum`, `PrixMaximum`, `PrixMoyen` arrondi à deux décimales et `SommePrixCatalogue`.
>
> **Vérification :** Une ligne ; `PrixMinimum` ne peut pas être nul et `PrixMoyen` est compris entre minimum et maximum s'il existe au moins un produit tarifé. La somme n'est pas un chiffre d'affaires.
>
> > [!tip]- Indice
> > Le filtre `WHERE ListPrice > 0` agit avant `COUNT`, `MIN`, `MAX`, `AVG` et `SUM`. `CAST(ROUND(AVG(...), 2) AS decimal(12,2))` règle l'affichage numérique.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT COUNT(*) AS ProduitsTarifes,
> >        MIN(ListPrice) AS PrixMinimum,
> >        MAX(ListPrice) AS PrixMaximum,
> >        CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen,
> >        SUM(ListPrice) AS SommePrixCatalogue
> > FROM Production.Product
> > WHERE ListPrice > 0;
> > ```
> >
> > Les agrégats décrivent exclusivement les fiches sélectionnées par `WHERE`. Si aucune ligne ne satisfaisait le filtre, `COUNT(*)` vaudrait zéro et les autres agrégats seraient `NULL`. La somme additionne une fois les prix des fiches ; aucune vente n'est observée.

> [!question]- Atelier 08.3 — Réaliser une répartition par couleur
> **À faire :** Afficher la **couleur brute** et le nombre de références de `Production.Product` pour chaque couleur, en conservant aussi le groupe des couleurs `NULL`. Trier par `Color` croissant.
>
> **Vérification :** Une ligne par valeur de couleur distincte, `NULL` compris ; la somme des `NombreProduits` de tous les groupes serait égale au total `COUNT(*)` de la table.
>
> > [!tip]- Indice
> > Utilise `GROUP BY Color`; conserve la colonne brute pour que le groupe `NULL` soit visible sans ambiguïté.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT Color,
> >        COUNT(*) AS NombreProduits
> > FROM Production.Product
> > GROUP BY Color
> > ORDER BY Color ASC;
> > ```
> >
> > `GROUP BY Color` associe les fiches de même couleur ; `COUNT(*)` calcule chaque effectif. SQL Server traite toutes les couleurs absentes comme un groupe, sans perdre ces fiches. Le tri ne fait que classer les groupes affichés.

> [!question]- Atelier 08.4 — Compter les personnes par catégorie
> **À faire :** Créer un tableau par `PersonType` avec le code de catégorie et `NombrePersonnes`, classé de l'effectif le plus élevé au plus faible, puis par code croissant.
>
> **Vérification :** Une ligne par valeur présente de `PersonType`. Le total des effectifs doit correspondre au nombre total de fiches de `Person.Person`.
>
> > [!tip]- Indice
> > La catégorie vient de `Person.Person` et s'utilise dans `GROUP BY PersonType`; trie par l'alias `NombrePersonnes`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT PersonType,
> >        COUNT(*) AS NombrePersonnes
> > FROM Person.Person
> > GROUP BY PersonType
> > ORDER BY NombrePersonnes DESC, PersonType ASC;
> > ```
> >
> > La colonne regroupée est `PersonType`, pas le nom de famille. `COUNT(*)` calcule le nombre de fiches par catégorie. Le tri secondaire évite une présentation instable en cas d'effectifs égaux.

> [!question]- Atelier 08.5 — Garder seulement les couleurs suffisamment représentées
> **À faire :** Pour les produits dont `ListPrice` est **strictement positif**, retourner uniquement les couleurs ayant **au moins 10 fiches** dans ce sous-ensemble. Colonnes : `Color` et `NombreProduits`. Classer par effectif décroissant et couleur croissante.
>
> **Vérification :** Tous les groupes retournés ont un effectif d'au moins 10, et toutes les lignes comptées ont un prix supérieur à zéro.
>
> > [!tip]- Indice
> > Tu as besoin de deux filtres à des moments différents : `WHERE` pour le prix de chaque fiche, `HAVING` pour l'effectif du groupe.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT Color,
> >        COUNT(*) AS NombreProduits
> > FROM Production.Product
> > WHERE ListPrice > 0
> > GROUP BY Color
> > HAVING COUNT(*) >= 10
> > ORDER BY NombreProduits DESC, Color ASC;
> > ```
> >
> > `WHERE` s'applique avant `GROUP BY` et élimine les tarifs non positifs. `HAVING COUNT(*) >= 10` décide quels groupes de couleur restent. Écrire `WHERE COUNT(*) >= 10` serait incorrect.

> [!question]- Atelier 08.6 — Distinguer une catégorie et une fiche
> **À faire :** Avec **deux requêtes indépendantes**, obtenir le nombre total de produits `TotalProduits`, le nombre de produits avec couleur `ProduitsAvecCouleur`, le nombre de couleurs distinctes `CouleursConnues` et le nombre de fiches sans couleur `ProduitsSansCouleur`. Présenter les quatre valeurs dans ton compte rendu. N'utilise aucune jointure.
>
> **Vérification :** La somme `COUNT(Color) + ProduitsSansCouleur` doit être égale au nombre de produits (tu peux contrôler cette égalité dans une requête séparée).
>
> > [!tip]- Indice
> > Pour compter les `NULL` sans utiliser `CASE` (vu plus tard), applique `WHERE Color IS NULL` dans une deuxième requête : l'atelier demande donc **deux SELECT indépendants**, puis une note qui réunit les nombres.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > -- 1. Total des fiches et couleurs connues distinctes.
> > SELECT COUNT(*) AS TotalProduits,
> >        COUNT(Color) AS ProduitsAvecCouleur,
> >        COUNT(DISTINCT Color) AS CouleursConnues
> > FROM Production.Product;
> > 
> > -- 2. Nombre de fiches sans couleur.
> > SELECT COUNT(*) AS ProduitsSansCouleur
> > FROM Production.Product
> > WHERE Color IS NULL;
> > ```
> >
> > Une première requête retourne les effectifs généraux, une seconde compte les lignes dont `Color` est `NULL`. `ProduitsAvecCouleur + ProduitsSansCouleur` doit égaler `TotalProduits`. Cette technique évite d'exiger une expression `CASE` non encore enseignée. Dans ton compte rendu, présente les chiffres sous les trois intitulés demandés.

> [!question]- Atelier 08.7 — Regrouper selon deux critères
> **À faire :** Pour tous les produits, afficher `Color`, `FinishedGoodsFlag` et `NombreProduits`, soit une ligne par **combinaison existante** de couleur et indicateur de produit fini. Trier par couleur, puis indicateur, tous deux croissants.
>
> **Vérification :** Chaque paire `(Color, FinishedGoodsFlag)` apparaît au plus une fois. La somme des effectifs correspond au nombre total de fiches produits.
>
> > [!tip]- Indice
> > Les deux colonnes de classement doivent figurer dans le `GROUP BY`; l'effectif utilise `COUNT(*)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT Color,
> >        FinishedGoodsFlag,
> >        COUNT(*) AS NombreProduits
> > FROM Production.Product
> > GROUP BY Color, FinishedGoodsFlag
> > ORDER BY Color ASC, FinishedGoodsFlag ASC;
> > ```
> >
> > Le regroupement à deux clés produit un effectif pour chaque paire présente. Il ne crée pas artificiellement une combinaison absente. `FinishedGoodsFlag` indique l'état produit fini, pas un nombre en stock.

> [!question]- Atelier 08.8 — Construire un classement de groupes
> **À faire :** Afficher les **5 premières couleurs** (couleur brute) ayant **au moins 3 fiches** à prix catalogue positif. Colonnes : `Color`, `NombreProduits` et `PrixMoyen` en `decimal(12,2)`. Classer par effectif décroissant puis couleur croissante. Le classement peut contenir le groupe de couleur `NULL`.
>
> **Vérification :** Au plus 5 lignes ; chaque groupe satisfait le seuil 3 sur les fiches tarifées ; aucune moyenne n'inclut un prix nul.
>
> > [!tip]- Indice
> > Dans l'ordre : `WHERE ListPrice > 0`, `GROUP BY Color`, `HAVING COUNT(*) >= 3`, puis `TOP (5)` et `ORDER BY NombreProduits DESC, Color ASC`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (5) Color,
> >        COUNT(*) AS NombreProduits,
> >        CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
> > FROM Production.Product
> > WHERE ListPrice > 0
> > GROUP BY Color
> > HAVING COUNT(*) >= 3
> > ORDER BY NombreProduits DESC, Color ASC;
> > ```
> >
> > Le prix moyen est calculé pour chaque groupe de couleur sur ses seules fiches tarifées. `HAVING` conserve les groupes suffisamment fournis, tandis que `TOP` applique la limite au classement des groupes. L'identité et le nombre des cinq groupes effectifs sont à constater dans SSMS, sans les inventer.

## 9. Auto-évaluation avant de passer aux jointures

1. Pourquoi `COUNT(*)` et `COUNT(Color)` peuvent-ils différer ?
2. Que se passe-t-il si tu mets `WHERE COUNT(*) >= 10` dans une requête de regroupement ?
3. Pourquoi `SUM(ListPrice)` sur `Production.Product` ne mesure-t-il pas les ventes ?
4. Comment savoir si `TOP (5)` retient toujours les cinq mêmes groupes ?
5. Pourquoi le groupe `Color IS NULL` ne doit-il pas être automatiquement supprimé ?

> [!success]- Réponses commentées
> **1.** `COUNT(*)` compte toutes les lignes, `COUNT(Color)` seulement celles dont la couleur est non `NULL`. **2.** `WHERE` ne peut pas filtrer un résultat agrégé : utilise `HAVING COUNT(*) >= 10` après `GROUP BY`. **3.** Il manque notamment les quantités achetées, les commandes et les prix réellement facturés. **4.** Le `ORDER BY` doit inclure un critère secondaire stable ; ici la couleur distingue les groupes (avec un seul groupe `NULL`). **5.** Une couleur absente reste une fiche valide à compter ; la supprimer fausserait le total.

### Recette finale

Tu dois être capable d'expliquer les quatre niveaux de lecture de cette requête, sans l'exécuter :

```sql
SELECT Color, COUNT(*) AS NombreProduits
FROM Production.Product
WHERE ListPrice > 0
GROUP BY Color
HAVING COUNT(*) >= 10
ORDER BY NombreProduits DESC, Color ASC;
```

**D'abord** les fiches tarifées, **ensuite** leurs groupes de couleur, **puis** le seuil sur la taille du groupe, **enfin** la présentation triée. Ce raisonnement servira dans les jointures du chapitre 09.

**Avant de passer à la partie 2 :** réalise l'[[Étape 03 - Construire les indicateurs du catalogue|étape 03 du fil rouge]] et, si tu le souhaites, le [[Projet 02 - Rapport qualité du catalogue|projet de consolidation facultatif]].

**Références officielles :** [COUNT](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/count-transact-sql?view=sql-server-ver17) · [AVG](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/avg-transact-sql?view=sql-server-ver17) · [GROUP BY](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-group-by-transact-sql?view=sql-server-ver17) · [HAVING](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-having-transact-sql?view=sql-server-ver17).

- [x] **Chapitre 08 validé** : huit ateliers résolus, un rapport par groupes compris et distinction entre tarif catalogue et ventes expliquée. #suivi-sql-server-lbd ✅ 2026-11-18

**Navigation :** [[Chapitre 07 - Calculer et transformer des valeurs|← Chapitre 07]] · [[Étape 03 - Construire les indicateurs du catalogue|Fil rouge étape 03 →]] · [[00 - Sommaire des fondamentaux|Sommaire]]


**Continuer après le jalon 03 :** [[Chapitre 09 - Comprendre les relations et joindre plusieurs tables|Chapitre 09 — Découvrir les jointures]].
