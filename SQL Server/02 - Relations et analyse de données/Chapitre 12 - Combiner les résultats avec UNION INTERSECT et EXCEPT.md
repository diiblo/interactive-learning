---
title: "Chapitre 12 — Combiner les résultats avec UNION INTERSECT et EXCEPT"
type: chapitre
parcours: sql-server-lbd
partie: 2
ordre: 12
obligatoire: true
tags: [sql-server, adventureworks2025, relations, analyse]
---

# Chapitre 12 — Combiner les résultats avec UNION INTERSECT et EXCEPT

> [!info] Navigation
> [[Chapitre 11 - Interroger avec des sous-requêtes|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire de la partie 2]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 13 - Classer les données avec CASE|Suite du parcours →]]

**Mission métier :** réunir, croiser et comparer des populations de produits et de commandes sans confondre ensemble, ligne et occurrence.

**Prérequis maîtrisés :** chapitres 09 à 11 (jointures, sous-requêtes, `EXISTS`) et chapitres 04 à 08 (`WHERE`, `OR`, `IN`, tri)

**À la fin du chapitre, tu sauras :** choisir `UNION`, `UNION ALL`, `INTERSECT` ou `EXCEPT` ; respecter leurs colonnes ; vérifier les doublons, le tri final et le sens des différences.

> [!note] Environnement commun
> Les requêtes interrogent **AdventureWorks2025 (édition OLTP)** et ne modifient aucune donnée. Les chiffres des tables sont à observer dans ton instance SQL Server : le cours fournit des invariants et des tests reproductibles, pas des résultats inventés. Les scripts sont dans le dossier `09 - Ressources et laboratoires/SQL/` (fichiers 22 à 27).


## 1. Une nouvelle question : réunir des résultats, pas des colonnes

Au chapitre 09, `JOIN` rapprochait **horizontalement** des colonnes de plusieurs tables, à l'aide d'une relation entre les lignes. Aujourd'hui, la responsable commerciale souhaite **réunir verticalement** plusieurs listes déjà produites : une liste de produits, puis une autre liste de produits, ou la liste de leurs identifiants communs.

Une opération ensembliste associe des résultats de plusieurs `SELECT` selon leurs **positions de colonnes**. Elle ne recherche pas de clé de jointure : chaque requête fournit déjà les valeurs à comparer. Une analogie aide : un `JOIN` enrichit chaque fiche avec des colonnes ; un `UNION` empile deux listes ayant la même structure.

| Opérateur | Question métier | Gestion des doublons |
|---|---|---|
| `UNION` | « Références rouges **ou** bleues » | Élimine les lignes identiques |
| `UNION ALL` | « Conserver chaque apparition des deux listes » | Conserve les répétitions |
| `INTERSECT` | « Références dans **les deux** sélections » | Élimine les lignes identiques |
| `EXCEPT` | « Références de A qui sont **absentes** de B » | Élimine les lignes identiques |

Attention : une **ligne identique** signifie les mêmes valeurs dans **toutes** les colonnes projetées. Si tu affiches `ProductID` et `Name`, c'est la paire qui est comparée ; si tu n'affiches que `ProductID`, tu compares les identifiants seulement.

## 2. `UNION` : rassembler deux listes de produits

```sql
USE [AdventureWorks2025];

SELECT p.ProductID, p.Name AS Produit
FROM Production.Product AS p
WHERE p.Color = N'Red'
UNION
SELECT p.ProductID, p.Name AS Produit
FROM Production.Product AS p
WHERE p.Color = N'Blue'
ORDER BY ProductID;
```

Les deux requêtes donnent **deux colonnes correspondantes**, d'abord l'identifiant, puis le nom. Le résultat global rassemble les fiches qui répondent à au moins un des filtres, sans répéter une ligne identique. `ORDER BY` n'apparaît **qu'une fois, après le second `SELECT`** : il classe le résultat combiné. L'alias affiché `Produit` est celui de la première branche.

### Les trois conditions de compatibilité

1. **Même nombre** de colonnes dans chaque `SELECT` : deux ici, pas deux contre trois.
2. **Même ordre logique** des colonnes : comparer `ProductID` à `ProductID` et `Name` à `Name` ; SQL Server ne devine pas la signification des colonnes.
3. **Types compatibles** par position : `int` avec `int`, texte avec texte, etc. Les conversions implicites peuvent produire une erreur ou changer le résultat ; il vaut mieux les éviter.

Les alias des colonnes du résultat viennent de la **première** sélection. L'ordre d'apparition des lignes n'est pas garanti sans `ORDER BY`, même si chaque branche interroge la même table.

## 3. `UNION ALL` : comprendre la différence par une expérience

Pour voir une répétition certaine, utilisons volontairement le **même filtre dans les deux branches** :

```sql
SELECT ProductID
FROM Production.Product
WHERE ListPrice > 0
UNION ALL
SELECT ProductID
FROM Production.Product
WHERE ListPrice > 0
ORDER BY ProductID;
```

Chaque identifiant qui satisfait le filtre figure **deux fois**. En remplaçant `UNION ALL` par `UNION`, il n'apparaît plus qu'une fois. Les deux requêtes sont valides, mais leur sens métier diffère : `UNION ALL` conserve les occurrences et peut être utile pour concaténer des jeux de données ; `UNION` fournit un ensemble dédoublonné.

**Piège métier :** une répétition n'est pas toujours un défaut à supprimer. Dans les commandes, deux lignes distinctes peuvent concerner le même produit : afficher seulement `ProductID` puis utiliser `UNION` peut faire disparaître une information de fréquence. L'opérateur doit refléter la question, pas seulement rendre le tableau plus court.

**Performance :** l'élimination de doublons nécessite du travail supplémentaire dans de nombreux plans d'exécution. On n'utilise cependant pas `UNION ALL` « parce qu'il est plus rapide » si les doublons faussent le besoin.

## 4. `INTERSECT` : trouver les produits correspondant à deux critères

Question : quelles références sont à la fois **de couleur renseignée** et **à prix catalogue positif** ?

```sql
SELECT ProductID
FROM Production.Product
WHERE Color IS NOT NULL
INTERSECT
SELECT ProductID
FROM Production.Product
WHERE ListPrice > 0
ORDER BY ProductID;
```

L'intersection retourne les identifiants présents des deux côtés, une fois chacun. Elle peut s'exprimer plus simplement avec un seul `WHERE ... AND ...` sur cette même table :

```sql
SELECT ProductID
FROM Production.Product
WHERE Color IS NOT NULL
  AND ListPrice > 0
ORDER BY ProductID;
```

Dans cet exemple, les deux requêtes doivent donner **exactement la même liste d'identifiants**. Pourquoi apprendre `INTERSECT` alors ? Parce que les deux ensembles peuvent provenir de requêtes plus élaborées, éventuellement de tables différentes, et que l'intersection rend le critère de présence commune explicite.

## 5. `EXCEPT` : rechercher les identifiants absents de la seconde sélection

Retrouvons, avec l'outil du jour, les produits qui n'apparaissent dans **aucune ligne de commande** :

```sql
SELECT p.ProductID
FROM Production.Product AS p
EXCEPT
SELECT d.ProductID
FROM Sales.SalesOrderDetail AS d
ORDER BY ProductID;
```

SQL Server conserve les identifiants de gauche **sauf** ceux présents à droite. L'ordre est important : `A EXCEPT B` n'équivaut généralement pas à `B EXCEPT A`. Ce rapport d'identifiants doit correspondre à celui du chapitre 11 :

```sql
SELECT p.ProductID
FROM Production.Product AS p
WHERE NOT EXISTS (
    SELECT 1 FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;
```

**Attention aux détails :** `EXCEPT` compare uniquement les colonnes projetées ; `NOT EXISTS` teste une relation corrélée. Ici, `ProductID` représente bien la même clé des deux côtés. N'essaie pas de retourner `p.Name` d'un côté et `d.ProductID` de l'autre : ce serait incompatible ou non pertinent.

### Contrôler deux méthodes par une différence vide

Un outil de vérification puissant consiste à calculer **`résultat A EXCEPT résultat B`**, puis **l'inverse**. Si les deux différences sont vides, les ensembles sont égaux. Pour des résultats où la multiplicité compte, cette méthode ne suffit pas : `EXCEPT` compare des ensembles **sans doublons**.

## 6. Les règles de `NULL`, des types et du tri

- Pour l'élimination des doublons dans les opérateurs ensemblistes, **deux valeurs `NULL` sont considérées comme égales**. Ce n'est pas la même logique que `WHERE x = NULL`, qui est indéterminée.
- Dans une requête avec `UNION`, `INTERSECT` ou `EXCEPT`, `ORDER BY` se place **à la fin**, et référence une colonne présente dans le résultat combiné.
- Une liste de deux colonnes n'est pas compatible avec une liste de trois colonnes, même si leurs noms se ressemblent.
- Si tu veux afficher une colonne de détail dans la liste des identifiants retournés par `EXCEPT`, construis ensuite une requête adaptée (par exemple filtrer `Production.Product` avec `IN (SELECT ... EXCEPT SELECT ...)`) : ne change pas arbitrairement la structure des ensembles comparés.
- SQL Server traite `INTERSECT` avant `UNION` et `EXCEPT` sans parenthèses explicites. Ici, chaque exemple utilise un seul opérateur. Pour une combinaison complexe, préfère des CTE après le chapitre 14 plutôt que de dépendre de la priorité par défaut.

## 7. Mini-recette d'un rapport ensembliste

Avant livraison, vérifie systématiquement : (1) **mêmes colonnes et mêmes types** ; (2) sens du filtre ; (3) besoin ou non de doublons ; (4) tri final ; (5) correspondance avec une seconde méthode comme `AND` ou `NOT EXISTS` ; (6) différence éventuelle entre *références* et *lignes de commande*.

> [!tip] Débogage
> Exécute les deux `SELECT` séparément, regarde leurs colonnes et quelques identifiants, puis assemble-les. Si le résultat semble étrange, retire temporairement toutes les colonnes sauf la clé métier utilisée pour comparer les ensembles.


## À toi de pratiquer

> [!question]- Atelier 12.1 — Regrouper deux couleurs
> **Mission.** Afficher `ProductID` et `Produit` pour les références de couleur `Red` ou `Black` avec `UNION`, puis classer par identifiant.
>
> **Contrôles.** Deux colonnes, aucun couple (`ProductID`, `Produit`) répété ; la couleur des fiches trouvées est `Red` ou `Black`.
>
> > [!tip]- Indice
> > Écris deux `SELECT` de structure identique ; un seul `ORDER BY` tout à la fin.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name AS Produit
> > FROM Production.Product
> > WHERE Color = N'Red'
> > UNION
> > SELECT ProductID, Name AS Produit
> > FROM Production.Product
> > WHERE Color = N'Black'
> > ORDER BY ProductID;
> > ```
> >
> > Chaque branche retourne identifiant et nom dans le même ordre. `UNION` retire les lignes identiques et le tri final impose un ordre stable.

> [!question]- Atelier 12.2 — Prouver les doublons de UNION ALL
> **Mission.** Exécuter deux fois la liste `ProductID` des produits à `ListPrice > 0` avec `UNION ALL`, puis refaire l'expérience avec `UNION`.
>
> **Contrôles.** La première version retourne **deux fois** chaque identifiant éligible ; la seconde, une fois. N'invente pas leur nombre exact.
>
> > [!tip]- Indice
> > Duplique littéralement le même `SELECT` avant de comparer les opérateurs.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID FROM Production.Product WHERE ListPrice > 0
> > UNION ALL
> > SELECT ProductID FROM Production.Product WHERE ListPrice > 0
> > ORDER BY ProductID;
> > 
> > SELECT ProductID FROM Production.Product WHERE ListPrice > 0
> > UNION
> > SELECT ProductID FROM Production.Product WHERE ListPrice > 0
> > ORDER BY ProductID;
> > ```
> >
> > Les deux branches puisent dans le même jeu. `UNION ALL` garde ses deux occurrences ; `UNION` ne conserve qu'une occurrence par identifiant. C'est une expérience contrôlée indépendante des chiffres exacts.

> [!question]- Atelier 12.3 — Rechercher une intersection
> **Mission.** Trouver les `ProductID` ayant une couleur non `NULL` et un prix catalogue strictement positif, avec `INTERSECT`.
>
> **Contrôles.** Chaque identifiant est unique et respecte les deux conditions. Vérifier contre un `WHERE` combiné.
>
> > [!tip]- Indice
> > La première branche vérifie `Color`, la seconde `ListPrice` ; projette `ProductID` dans les deux.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID FROM Production.Product WHERE Color IS NOT NULL
> > INTERSECT
> > SELECT ProductID FROM Production.Product WHERE ListPrice > 0
> > ORDER BY ProductID;
> > 
> > SELECT ProductID FROM Production.Product
> > WHERE Color IS NOT NULL AND ListPrice > 0
> > ORDER BY ProductID;
> > ```
> >
> > Les deux filtres s'appliquent à la même clé unique. Par conséquent l'intersection des deux ensembles est égale à la condition `AND` ; compare les identifiants retournés, pas seulement le nombre de lignes.

> [!question]- Atelier 12.4 — Différence catalogue / commandes
> **Mission.** Lister, avec `EXCEPT`, les identifiants des produits du catalogue **sans aucune** ligne de détail de commande.
>
> **Contrôles.** Les résultats sont des `ProductID` uniques et correspondent à ceux du `NOT EXISTS` du chapitre 11.
>
> > [!tip]- Indice
> > L'ensemble de gauche est `Production.Product` ; à droite `Sales.SalesOrderDetail`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID FROM Production.Product
> > EXCEPT
> > SELECT ProductID FROM Sales.SalesOrderDetail
> > ORDER BY ProductID;
> > ```
> >
> > `EXCEPT` retire du catalogue les identifiants observés dans les détails de commande. L'absence concerne la table de détails, sans conclure que le produit est inutilisable.

> [!question]- Atelier 12.5 — Tester le sens de EXCEPT
> **Mission.** Produire les identifiants de détails de commande qui ne seraient **pas** trouvés dans `Production.Product`. Expliquer pourquoi il est normal d'obtenir éventuellement zéro ligne.
>
> **Contrôles.** Aucun nombre attendu imposé ; la requête teste une anomalie référentielle potentielle.
>
> > [!tip]- Indice
> > Inverse les deux ensembles de l'atelier précédent.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID FROM Sales.SalesOrderDetail
> > EXCEPT
> > SELECT ProductID FROM Production.Product
> > ORDER BY ProductID;
> > ```
> >
> > La table des détails est maintenant à gauche. Si les clés étrangères sont respectées, elle ne contient aucun produit inexistant dans le catalogue ; un résultat non vide serait un signal à examiner.

> [!question]- Atelier 12.6 — Vérifier une équivalence dans les deux sens
> **Mission.** Comparer les identifiants sélectionnés par `Color IN (N'Red', N'Black')` à ceux de `Color = N'Red' OR Color = N'Black'`. Faire deux `EXCEPT`.
>
> **Contrôles.** Les deux différences doivent renvoyer zéro ligne. Aucun `ProductID` n'est compté deux fois.
>
> > [!tip]- Indice
> > Prends l'expression `IN` à gauche dans le premier test, l'expression `OR` à gauche dans le second.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID FROM Production.Product
> > WHERE Color IN (N'Red', N'Black')
> > EXCEPT
> > SELECT ProductID FROM Production.Product
> > WHERE Color = N'Red' OR Color = N'Black';
> > 
> > SELECT ProductID FROM Production.Product
> > WHERE Color = N'Red' OR Color = N'Black'
> > EXCEPT
> > SELECT ProductID FROM Production.Product
> > WHERE Color IN (N'Red', N'Black');
> > ```
> >
> > Les deux conditions sont logiquement équivalentes et les ensembles doivent coïncider dans les deux sens. Ce test est plus solide qu'une simple comparaison de `COUNT(*)` : deux listes peuvent avoir le même effectif sans être les mêmes.

> [!question]- Atelier 12.7 — Combiner deux populations commerciales
> **Mission.** Lister les `SalesOrderID` des commandes dont `OnlineOrderFlag = 1` et celles dont `TotalDue > 1000`, en ne gardant qu'une fois chaque identifiant. Classer par identifiant.
>
> **Contrôles.** Une commande affichée est en ligne, de total strictement supérieur à 1000, ou les deux. Pas de duplicata d'identifiant.
>
> > [!tip]- Indice
> > Les deux `SELECT` lisent `Sales.SalesOrderHeader`, chacun son `WHERE`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT SalesOrderID FROM Sales.SalesOrderHeader
> > WHERE OnlineOrderFlag = 1
> > UNION
> > SELECT SalesOrderID FROM Sales.SalesOrderHeader
> > WHERE TotalDue > 1000
> > ORDER BY SalesOrderID;
> > ```
> >
> > `UNION` réalise le « ou inclusif » sur les identifiants, et retire les doublons des commandes qui respectent simultanément les deux filtres. `TotalDue` est un montant de commande, pas un tarif de catalogue.

> [!question]- Atelier 12.8 — Intersection des commandes en ligne et importantes
> **Mission.** Reprendre les critères de l'atelier 12.7, mais ne garder que les commandes présentes dans **les deux** populations.
>
> **Contrôles.** Chaque identifiant répond à `OnlineOrderFlag = 1 AND TotalDue > 1000`.
>
> > [!tip]- Indice
> > Remplace `UNION` par `INTERSECT` et compare avec un seul `WHERE` combiné.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT SalesOrderID FROM Sales.SalesOrderHeader
> > WHERE OnlineOrderFlag = 1
> > INTERSECT
> > SELECT SalesOrderID FROM Sales.SalesOrderHeader
> > WHERE TotalDue > 1000
> > ORDER BY SalesOrderID;
> > ```
> >
> > `INTERSECT` conserve les commandes à la fois en ligne et au-dessus du seuil. Un `WHERE OnlineOrderFlag = 1 AND TotalDue > 1000` sur la même table permet de vérifier les résultats.


## Autoévaluation et validation

Avant de valider, prends une paire de résultats et compare-les dans les deux sens avec `EXCEPT`. Explique pourquoi une différence vide est plus informative qu'un seul comptage, et pourquoi `UNION ALL` peut changer le nombre de lignes sans changer les identifiants distincts.

- [ ] **Chapitre 12 validé** : exemples exécutés, ateliers résolus puis contrôlés, erreurs comprises. #suivi-sql-server-lbd

[[Chapitre 11 - Interroger avec des sous-requêtes|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 13 - Classer les données avec CASE|Suite →]]
