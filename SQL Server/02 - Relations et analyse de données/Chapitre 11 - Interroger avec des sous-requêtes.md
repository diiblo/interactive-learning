---
title: "Chapitre 11 — Interroger avec des sous-requêtes"
type: chapitre
parcours: sql-server-lbd
partie: 2
ordre: 11
obligatoire: true
tags: [sql-server, adventureworks2025, relations, analyse]
---

# Chapitre 11 — Interroger avec des sous-requêtes

> [!info] Navigation
> [[Chapitre 10 - Conserver les lignes sans correspondance|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire de la partie 2]] · [[01 - Tableau de bord|Progression]] · [[Étape 05 - Auditer les produits commandes et non commandes|Étape suivante →]]

**Mission métier :** comparer un produit à son groupe et repérer les produits présents ou absents des commandes sans dupliquer les lignes.

**Prérequis maîtrisés :** chapitres 09 et 10 pour les relations ; chapitres 04 à 08 pour filtres, `IN`, calculs et `AVG`.

**À la fin du chapitre, tu sauras :** utiliser une sous-requête scalaire ; employer `IN` avec un `SELECT` ; distinguer `EXISTS` de `NOT EXISTS` ; écrire une corrélation ; reconnaître le piège de `NULL`.

> [!note] Environnement commun
> Exécute les requêtes dans **AdventureWorks2025 (édition OLTP)**. Les exemples sont en **lecture seule**. Les chiffres exacts dépendent de la sauvegarde et doivent être constatés dans SSMS ; les invariants indiqués dans les contrôles, eux, sont vérifiables.

## 1. Une requête à l'intérieur d'une autre requête

Tu sais désormais joindre des tables. Mais certaines questions peuvent se traduire naturellement par **deux étapes logiques** :

1. déterminer une référence (une moyenne, une liste d'identifiants, l'existence de lignes) ;
2. utiliser cette référence pour filtrer une autre requête.

Une **sous-requête** est un `SELECT` écrit à l'intérieur d'une instruction `SELECT`. Elle ne crée aucune table et ne modifie aucune donnée. Tu vas apprendre à reconnaître trois cas :

| Forme | Exemple de question | Résultat attendu de la sous-requête |
|---|---|---|
| Scalaire | « Le prix dépasse-t-il la moyenne du catalogue ? » | une seule valeur |
| Liste avec `IN` | « Produit dans l'une des sous-catégories Road ? » | plusieurs valeurs d'une colonne |
| Test d'existence avec `EXISTS` | « Produit présent dans au moins une ligne de commande ? » | au moins une ligne, ou aucune |

**Important :** une sous-requête n'est pas systématiquement meilleure qu'une jointure. On la choisit lorsque sa formulation rend le critère plus clair et limite le risque de dupliquer des lignes du résultat principal.

## 2. Sous-requête scalaire : comparer chaque prix à une moyenne

Le chapitre 08 permettait de calculer le prix moyen des produits tarifés :

```sql
USE [AdventureWorks2025];

SELECT AVG(ListPrice) AS MoyenneCatalogue
FROM Production.Product
WHERE ListPrice > 0;
```

Au lieu de relever cette moyenne à la main, on peut l'insérer dans un autre `SELECT` :

```sql
SELECT p.ProductID,
       p.Name,
       p.ListPrice
FROM Production.Product AS p
WHERE p.ListPrice > (
    SELECT AVG(q.ListPrice)
    FROM Production.Product AS q
    WHERE q.ListPrice > 0
)
ORDER BY p.ListPrice DESC, p.ProductID;
```

La sous-requête entre parenthèses calcule une **valeur unique**. Le filtre externe sélectionne les produits dont le prix catalogue dépasse cette valeur. Les alias `p` et `q` évitent la confusion entre la requête externe et interne, même si elles utilisent la même table.

`AVG` retourne `NULL` si aucun prix positif n'existe. Une comparaison avec `NULL` n'étant pas vraie, le résultat externe serait vide : cela peut être cohérent et doit être interprété, pas corrigé au hasard.

> [!warning] Scalaire ne signifie pas « n'importe quel SELECT »
> Avec `>` ou `=`, une sous-requête scalaire doit retourner **au plus une ligne**. Si elle retourne plusieurs lignes, SQL Server signale une erreur. Un agrégat sans `GROUP BY` comme `AVG` garantit ici une seule ligne.

## 3. Sous-requête avec `IN` : filtrer par une liste produite par SQL

Au chapitre 06, `IN (1, 2, 3)` utilisait une liste écrite à la main. La liste peut aussi être calculée :

```sql
SELECT p.ProductID,
       p.Name AS Produit,
       p.ProductSubcategoryID
FROM Production.Product AS p
WHERE p.ProductSubcategoryID IN (
    SELECT s.ProductSubcategoryID
    FROM Production.ProductSubcategory AS s
    WHERE s.Name LIKE N'Road%'
)
ORDER BY p.ProductID;
```

La sous-requête renvoie **une seule colonne**, éventuellement plusieurs lignes : les identifiants des sous-catégories correspondant au motif. La requête externe conserve les produits ayant un de ces identifiants.

Ce filtre ressemble à l'atelier 09.3 avec `INNER JOIN`. Les deux formulations peuvent exprimer le même ensemble de produits lorsque la liaison est bien définie, mais `IN` précise directement **l'appartenance** à une liste plutôt que la présentation de colonnes de la seconde table.

Pour voir le fonctionnement, exécute d'abord **la sous-requête seule**, puis la requête complète. Une liste vide donnera une sélection vide, ce qui est normal.

## 4. `EXISTS` : poser une question oui/non sans multiplier les produits

Une commande peut contenir de nombreuses lignes de détail. Si nous joignons `Product` à `SalesOrderDetail`, un produit commandé plusieurs fois risque d'apparaître plusieurs fois. Si la question est seulement « ce produit a-t-il déjà été commandé ? », on peut tester l'existence :

```sql
SELECT p.ProductID, p.Name AS Produit
FROM Production.Product AS p
WHERE EXISTS (
    SELECT 1
    FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;
```

`EXISTS` est vrai si sa sous-requête renvoie **au moins une ligne**. `SELECT 1` veut simplement dire que nous n'avons **pas besoin de lire une colonne particulière** pour savoir si une ligne existe ; cette expression ne crée pas une ligne de commande.

La condition `d.ProductID = p.ProductID` est fondamentale. La sous-requête est dite **corrélée** parce qu'elle dépend de la valeur du produit considéré par la requête externe. Conceptuellement, SQL Server teste : « existe-t-il un détail avec cet identifiant de produit ? ».

Sans ce lien, `EXISTS (SELECT 1 FROM Sales.SalesOrderDetail)` serait identique pour **tous** les produits, puisque la table possède ou non au moins une ligne. C'est une erreur fréquente : la requête est valide, mais le résultat ne répond plus à la question.

**Contrôle robuste :** chaque `ProductID` apparaît au plus une fois, car les lignes affichées proviennent uniquement de `Production.Product` et la condition `EXISTS` ne les duplique pas.

## 5. `NOT EXISTS` : repérer ce qui n'a jamais été associé

Pour obtenir les produits **sans aucune ligne de commande**, il suffit d'inverser le test :

```sql
SELECT p.ProductID, p.Name AS Produit
FROM Production.Product AS p
WHERE NOT EXISTS (
    SELECT 1
    FROM Sales.SalesOrderDetail AS d
    WHERE d.ProductID = p.ProductID
)
ORDER BY p.ProductID;
```

Cela ne signifie pas forcément « produit invendable » : une référence peut n'avoir jamais été vendue, être nouvelle, être un composant interne ou relever d'un autre contexte métier. Ici, la conclusion exacte est **aucune ligne correspondante dans `Sales.SalesOrderDetail`**.

Le chapitre 10 permet une autre formulation :

```sql
SELECT p.ProductID, p.Name AS Produit
FROM Production.Product AS p
LEFT JOIN Sales.SalesOrderDetail AS d
    ON p.ProductID = d.ProductID
WHERE d.SalesOrderDetailID IS NULL
ORDER BY p.ProductID;
```

Les deux requêtes décrivent la même absence de correspondance sur cette relation. `NOT EXISTS` est souvent plus direct à lire et évite de créer dans le raisonnement un ensemble potentiellement très grand de lignes jointes.

**Contrôle de cohérence sans valeurs préétablies :** le nombre de produits pour lesquels `EXISTS` est vrai **plus** le nombre de produits pour lesquels `NOT EXISTS` est vrai doit égaler `COUNT(*)` de `Production.Product`. Tous les produits sont nécessairement dans une de ces deux catégories.

## 6. Sous-requête corrélée avec un agrégat : dépasser la moyenne de son groupe

Le filtre de la section 2 comparait chaque produit à la **moyenne générale**. Ici, la responsable souhaite savoir : « ce produit coûte-t-il plus cher que le prix moyen **de sa propre sous-catégorie** ? ».

```sql
SELECT p.ProductID,
       p.Name AS Produit,
       p.ProductSubcategoryID,
       p.ListPrice
FROM Production.Product AS p
WHERE p.ProductSubcategoryID IS NOT NULL
  AND p.ListPrice > 0
  AND p.ListPrice > (
      SELECT AVG(q.ListPrice)
      FROM Production.Product AS q
      WHERE q.ProductSubcategoryID = p.ProductSubcategoryID
        AND q.ListPrice > 0
  )
ORDER BY p.ProductSubcategoryID, p.ListPrice DESC, p.ProductID;
```

La ligne essentielle est **`q.ProductSubcategoryID = p.ProductSubcategoryID`** : la moyenne interne dépend du groupe du produit externe. Le filtre `q.ListPrice > 0` garantit que l'on compare les références tarifées entre elles ; le même filtre côté `p` écarte les produits à prix non positif.

La comparaison ne signifie **pas** que le produit rapporte davantage : elle porte uniquement sur des **prix catalogue**. Le calcul d'un chiffre d'affaires réclame des quantités et montants transactionnels, ce qui nécessitera des décisions supplémentaires de modélisation métier.

Pour déboguer cette requête, choisis une sous-catégorie observée dans SSMS, calcule sa moyenne seule avec `AVG`, puis compare les produits du groupe à cette valeur.

## 7. Les pièges `NULL`, `NOT IN` et les résultats inattendus

Un piège subtil apparaît si une liste utilisée par `NOT IN` peut contenir `NULL`. Teste cet exemple autonome de lecture seule :

```sql
-- Expression vraie : 2 n'est ni 1 ni 3.
SELECT 2 AS Valeur
WHERE 2 NOT IN (1, 3);

-- Aucun résultat : la présence de NULL rend le test indéterminé.
SELECT 2 AS Valeur
WHERE 2 NOT IN (1, NULL);
```

Dans la logique SQL à trois valeurs, une comparaison avec `NULL` est **inconnue**, pas fausse. `WHERE` ne garde que les prédicats vrais. Pour chercher une absence de correspondance, `NOT EXISTS` est plus facile à raisonner et généralement plus sûr qu'un `NOT IN` dont la sous-requête peut inclure des `NULL`.

Retiens aussi :

- `IN (SELECT ...)` attend une liste **d'une colonne**, pas deux ;
- `EXISTS` ignore les valeurs sélectionnées : seul le fait qu'une **ligne existe** compte ;
- une sous-requête corrélée doit avoir la bonne condition de corrélation ;
- un `ORDER BY` sans `TOP` dans une sous-requête scalaire n'est pas une technique fiable pour « choisir une valeur » ; utilise la fonction d'agrégation adaptée à la question ;
- préfère des alias différents pour distinguer la requête extérieure de la requête intérieure.

Ces outils complètent les jointures. Le prochain chapitre du programme (12) permettra d'unir des résultats avec `UNION`, `INTERSECT` et `EXCEPT`.

## Erreurs à éviter et contrôles

- **Sous-requête scalaire à plusieurs lignes** : un comparateur comme `>` ne peut pas comparer un prix à un ensemble multiligne sans opérateur approprié.
- **Oublier la corrélation** dans `EXISTS` : une sous-requête qui retourne une ligne rend le test vrai pour tous les produits, pas uniquement pour les correspondances.
- **Joindre une table un-à-plusieurs juste pour vérifier l'existence** : les produits seraient dupliqués dans le résultat ; `EXISTS` exprime mieux la question.
- **Utiliser `NOT IN` sur une liste pouvant contenir `NULL`** : le comportement peut être inattendu ; préférer `NOT EXISTS` pour les recherches d'absence.
- **Interpréter le prix catalogue comme un chiffre d'affaires** : les ventes requièrent des lignes de commandes et des montants adaptés.

## À toi de pratiquer

> [!question]- Atelier 11.1 — Dépasser le prix catalogue moyen
> **Mission.** Afficher `ProductID`, `Name`, `ListPrice` de tous les produits dont le prix **dépasse la moyenne des prix positifs** du catalogue. Trier par prix décroissant puis identifiant.

> **Contrôles.** Le filtre utilise la **même** moyenne pour toutes les lignes ; aucune ligne retournée n’a un prix inférieur ou égal au seuil.

> > [!tip]- Indice
> > Calcule `AVG(ListPrice)` dans une sous-requête sans `GROUP BY` avec `WHERE ListPrice > 0`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name, p.ListPrice
> > FROM Production.Product AS p
> > WHERE p.ListPrice > (
> >     SELECT AVG(q.ListPrice)
> >     FROM Production.Product AS q
> >     WHERE q.ListPrice > 0
> > )
> > ORDER BY p.ListPrice DESC, p.ProductID;
> > ```
>
> > La sous-requête est scalaire : `AVG` produit une seule valeur. Chaque produit est comparé à ce même seuil, qui n’est pas sa moyenne de sous-catégorie.


> [!question]- Atelier 11.2 — Sélectionner les sous-catégories par liste dynamique
> **Mission.** Afficher les produits dont la sous-catégorie a un nom commençant par `Mountain`, avec `ProductID`, `Name` et `ProductSubcategoryID`. Utiliser `IN (SELECT ...)` et trier par identifiant.

> **Contrôles.** Aucun nom de sous-catégorie n’est inventé dans la requête externe ; si la sous-requête est vide, aucun produit n’est retourné.

> > [!tip]- Indice
> > Dans `IN`, renvoie **seulement** `s.ProductSubcategoryID`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name, p.ProductSubcategoryID
> > FROM Production.Product AS p
> > WHERE p.ProductSubcategoryID IN (
> >     SELECT s.ProductSubcategoryID
> >     FROM Production.ProductSubcategory AS s
> >     WHERE s.Name LIKE N'Mountain%'
> > )
> > ORDER BY p.ProductID;
> > ```
>
> > `IN` compare une valeur de la fiche produit à la liste des identifiants trouvés dans `ProductSubcategory`. Une sous-requête avec deux colonnes ne conviendrait pas à ce prédicat.


> [!question]- Atelier 11.3 — Identifier les produits présents dans des commandes
> **Mission.** Lister les `ProductID` et `Name` des produits associés à **au moins une** ligne dans `Sales.SalesOrderDetail`. Ne pas faire de jointure dans la requête externe et éviter les doublons.

> **Contrôles.** Chaque identifiant de produit figure au plus une fois ; il existe au moins un détail de commande correspondant pour chaque ligne.

> > [!tip]- Indice
> > Utilise `EXISTS (SELECT 1 FROM Sales.SalesOrderDetail AS d WHERE d.ProductID = p.ProductID)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name
> > FROM Production.Product AS p
> > WHERE EXISTS (
> >     SELECT 1
> >     FROM Sales.SalesOrderDetail AS d
> >     WHERE d.ProductID = p.ProductID
> > )
> > ORDER BY p.ProductID;
> > ```
>
> > `EXISTS` teste l’existence, sans ramener les lignes de commandes dans le résultat. L’égalité corrélée empêche de répondre simplement « la table contient-elle une commande ? ».


> [!question]- Atelier 11.4 — Repérer les produits sans ligne de commande
> **Mission.** Afficher les produits pour lesquels il **n’existe aucune** ligne de commande, avec identifiant et nom, classés par identifiant.

> **Contrôles.** Un produit retourné n’a aucun `ProductID` correspondant dans `Sales.SalesOrderDetail`.

> > [!tip]- Indice
> > Inverse l’atelier 11.3 avec `NOT EXISTS` ; conserve le lien `d.ProductID = p.ProductID`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name
> > FROM Production.Product AS p
> > WHERE NOT EXISTS (
> >     SELECT 1
> >     FROM Sales.SalesOrderDetail AS d
> >     WHERE d.ProductID = p.ProductID
> > )
> > ORDER BY p.ProductID;
> > ```
>
> > `NOT EXISTS` élimine les produits avec au moins un détail et conserve ceux sans aucun. Ce constat ne suffit pas à dire qu’ils sont « invendables » : le périmètre est uniquement cette table de détails.


> [!question]- Atelier 11.5 — Contrôler la partition des produits commandés ou non
> **Mission.** Rédiger **trois requêtes de comptage** : nombre de produits avec au moins une ligne de commande, sans aucune ligne de commande, puis nombre total de produits. Vérifier la somme des deux premiers.

> **Contrôles.** La somme des deux premiers compteurs égale `COUNT(*)` de `Production.Product`, quels que soient les chiffres observés.

> > [!tip]- Indice
> > Les deux premières requêtes réutilisent `EXISTS` et `NOT EXISTS`, avec `COUNT(*)` au lieu de noms.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT COUNT(*) AS ProduitsAvecCommande
> > FROM Production.Product AS p
> > WHERE EXISTS (
> >     SELECT 1 FROM Sales.SalesOrderDetail AS d
> >     WHERE d.ProductID = p.ProductID
> > );
> > 
> > SELECT COUNT(*) AS ProduitsSansCommande
> > FROM Production.Product AS p
> > WHERE NOT EXISTS (
> >     SELECT 1 FROM Sales.SalesOrderDetail AS d
> >     WHERE d.ProductID = p.ProductID
> > );
> > 
> > SELECT COUNT(*) AS TousLesProduits
> > FROM Production.Product;
> > ```
>
> > Pour un produit donné, il existe soit au moins un détail, soit aucun. Cette partition exhaustive est un contrôle plus fiable qu’un total numérique copié d’une autre édition AdventureWorks.


> [!question]- Atelier 11.6 — Comparer un prix à sa sous-catégorie
> **Mission.** Lister les produits tarifés (`ListPrice` strictement positif) dont le prix dépasse la moyenne **des prix positifs de leur propre sous-catégorie**. Afficher `ProductID`, `Name`, `ProductSubcategoryID`, `ListPrice`, trier par sous-catégorie puis prix décroissant puis identifiant.

> **Contrôles.** Aucun produit sans sous-catégorie ; dans chaque groupe les produits retournés sont au-dessus de **leur** moyenne locale.

> > [!tip]- Indice
> > Sous-requête corrélée : `q.ProductSubcategoryID = p.ProductSubcategoryID`. Ajouter le même filtre prix positif à l’intérieur et à l’extérieur.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name, p.ProductSubcategoryID, p.ListPrice
> > FROM Production.Product AS p
> > WHERE p.ProductSubcategoryID IS NOT NULL
> >   AND p.ListPrice > 0
> >   AND p.ListPrice > (
> >       SELECT AVG(q.ListPrice)
> >       FROM Production.Product AS q
> >       WHERE q.ProductSubcategoryID = p.ProductSubcategoryID
> >         AND q.ListPrice > 0
> >   )
> > ORDER BY p.ProductSubcategoryID, p.ListPrice DESC, p.ProductID;
> > ```
>
> > La corrélation change le seuil selon le groupe du produit extérieur. Comparer à une moyenne générale aurait répondu à une autre question métier ; filtrer les prix positifs des deux côtés donne une population cohérente.


> [!question]- Atelier 11.7 — Comparer deux façons de chercher les sous-catégories vides
> **Mission.** Écrire une requête `NOT EXISTS` donnant les sous-catégories sans produits (`ProductSubcategoryID`, `Name`), puis comparer ses identifiants au `LEFT JOIN ... IS NULL` du chapitre 10.

> **Contrôles.** Les deux ensembles d’identifiants doivent être égaux ; il peut être vide selon les données.

> > [!tip]- Indice
> > La corrélation relie `p.ProductSubcategoryID` à `s.ProductSubcategoryID`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT s.ProductSubcategoryID, s.Name
> > FROM Production.ProductSubcategory AS s
> > WHERE NOT EXISTS (
> >     SELECT 1
> >     FROM Production.Product AS p
> >     WHERE p.ProductSubcategoryID = s.ProductSubcategoryID
> > )
> > ORDER BY s.ProductSubcategoryID;
> > 
> > SELECT s.ProductSubcategoryID, s.Name
> > FROM Production.ProductSubcategory AS s
> > LEFT JOIN Production.Product AS p
> >     ON s.ProductSubcategoryID = p.ProductSubcategoryID
> > WHERE p.ProductID IS NULL
> > ORDER BY s.ProductSubcategoryID;
> > ```
>
> > `NOT EXISTS` formule l’absence de produit sans fabriquer de lignes jointes ; l’anti-jointure externe utilise une clé non nullable côté produit pour repérer cette même absence. Les résultats doivent concorder.


> [!question]- Atelier 11.8 — Comprendre le piège de NOT IN et NULL
> **Mission.** Exécuter deux `SELECT` autonomes : tester `2 NOT IN (1,3)` et `2 NOT IN (1,NULL)`. Expliquer pourquoi le deuxième ne renvoie pas la ligne attendue intuitivement.

> **Contrôles.** Le premier affiche la valeur 2 ; le second ne renvoie aucune ligne, car le prédicat n’est pas vrai.

> > [!tip]- Indice
> > `WHERE` ne conserve que le vrai ; une comparaison à `NULL` produit un résultat inconnu.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > SELECT 2 AS Valeur
> > WHERE 2 NOT IN (1, 3);
> > 
> > SELECT 2 AS Valeur
> > WHERE 2 NOT IN (1, NULL);
> > ```
>
> > `NOT IN` est équivalent à plusieurs inégalités combinées ; la comparaison avec `NULL` reste inconnue. `WHERE` écarte donc la ligne. Pour une absence de correspondance métier, `NOT EXISTS` évite ce piège si les identifiants recherchés peuvent être `NULL`.


## Défi de compréhension

**Question de conception :** tu dois afficher une seule ligne par produit, avec uniquement son identifiant et son nom, mais seulement s’il figure dans au moins une commande. Explique pourquoi `EXISTS` convient mieux qu’une jointure sur toutes les lignes de détail.

## Sources pour vérifier la syntaxe

[Microsoft — sous-requêtes](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/select-subqueries-transact-sql?view=sql-server-ver17) · [Microsoft — `EXISTS`](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/exists-transact-sql?view=sql-server-ver17)

- [ ] **Chapitre 11 validé** : tous les ateliers résolus, requêtes testées et résultats interprétés. #suivi-sql-server-lbd

**Suite :** [[Étape 05 - Auditer les produits commandes et non commandes|Valider le jalon 05]], puis [[Chapitre 12 - Combiner les résultats avec UNION INTERSECT et EXCEPT|commencer le chapitre 12 →]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]]
