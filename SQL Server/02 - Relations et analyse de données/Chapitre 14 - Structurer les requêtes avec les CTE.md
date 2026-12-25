---
title: "Chapitre 14 — Structurer les requêtes avec les CTE"
type: chapitre
parcours: sql-server-lbd
partie: 2
ordre: 14
obligatoire: true
tags: [sql-server, adventureworks2025, relations, analyse]
---

# Chapitre 14 — Structurer les requêtes avec les CTE

> [!info] Navigation
> [[Chapitre 13 - Classer les données avec CASE|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire de la partie 2]] · [[01 - Tableau de bord|Progression]] · [[Étape 07 - Construire un rapport commercial en plusieurs étapes|Jalon 07 →]] · [[Chapitre 15 - Analyser avec les fonctions de fenêtre|Chapitre suivant →]]

**Mission métier :** rendre lisibles les rapports en plusieurs étapes, compter correctement à chaque granularité et découvrir la récursion sans modifier les données.

**Prérequis maîtrisés :** chapitres 09 à 13, en particulier `LEFT JOIN`, `GROUP BY`, sous-requêtes, `UNION ALL` et `CASE`

**À la fin du chapitre, tu sauras :** définir une CTE avec `;WITH`, chaîner deux résultats nommés, comprendre leur portée et construire une récursion bornée avec `MAXRECURSION`.

> [!note] Environnement commun
> Les requêtes interrogent **AdventureWorks2025 (édition OLTP)** et ne modifient aucune donnée. Les chiffres des tables sont à observer dans ton instance SQL Server : le cours fournit des invariants et des tests reproductibles, pas des résultats inventés. Les scripts sont dans le dossier `09 - Ressources et laboratoires/SQL/` (fichiers 22 à 27).


## 1. Le problème : répéter un calcul complique les requêtes

Au chapitre 13, pour regrouper les produits par une étiquette `CASE`, tu as dû écrire deux fois la même expression. Et pour répondre à une demande en plusieurs étapes — « calculer les effectifs par sous-catégorie, puis ne retenir que les sous-catégories importantes » — une requête peut devenir difficile à relire.

La **CTE** (*Common Table Expression*, ou expression de table commune) donne un **nom temporaire à un résultat de requête**, utilisable immédiatement dans l'instruction qui suit. Elle ne crée pas de table durable. Voici la structure générale :

```sql
;WITH NomDuResultat AS (
    SELECT ...
    FROM ...
)
SELECT ...
FROM NomDuResultat;
```

Le point-virgule initial est une précaution utile dans SSMS : lorsque `WITH` n'est pas la première instruction du lot, l'instruction précédente doit être terminée correctement. **`WITH` fait partie de la requête ; la CTE ne vit que pour l'instruction immédiatement suivante.** Il n'y a ni `CREATE TABLE`, ni table temporaire persistant après la requête.

Nous allons utiliser les CTE pour clarifier des analyses réelles dans AdventureWorks2025, puis découvrir une forme particulière : les CTE **récursives**.

## 2. Première CTE : donner un nom à une sélection

Commençons par une version facile à lire :

```sql
USE [AdventureWorks2025];

;WITH ProduitsTarifes AS (
    SELECT ProductID, Name, ListPrice
    FROM Production.Product
    WHERE ListPrice > 0
)
SELECT TOP (12) ProductID, Name, ListPrice
FROM ProduitsTarifes
ORDER BY ListPrice DESC, ProductID;
```

**Étape 1 :** `ProduitsTarifes` décrit un résultat intermédiaire avec trois colonnes et seulement des prix positifs.

**Étape 2 :** la requête finale lit cette sélection comme une source nommée, puis applique le tri et la limite. Le préfixe `;` avant `WITH` évite un problème de ponctuation après un `USE` ou un `SELECT` précédent dans le même script.

**Contrôle :** la requête retourne au plus 12 lignes, chacune à prix strictement positif, avec un ordre contrôlé. Cette CTE simple n'est pas obligatoire ; c'est un premier entraînement pour apprendre où finit la définition et où commence la requête qui l'utilise.

> [!warning] La portée est une seule instruction
> Cette seconde instruction, lancée après la requête précédente, échouera : `SELECT * FROM ProduitsTarifes;` — le nom n'existe plus. Pour réutiliser la CTE, réécris-la devant la nouvelle requête, ou apprends plus tard à enregistrer la logique sous une autre forme (vue ou table temporaire).

## 3. Une CTE pour classer, puis regrouper avec CASE

Reprenons exactement le problème de l'ancien chapitre : une gamme de prix, puis son effectif. La CTE évite d'écrire deux fois le `CASE` :

```sql
;WITH CatalogueSegmente AS (
    SELECT ProductID, ListPrice,
           CASE
               WHEN ListPrice = 0 THEN N'Sans prix'
               WHEN ListPrice < 100 THEN N'Moins de 100'
               ELSE N'100 ou plus'
           END AS Gamme
    FROM Production.Product
)
SELECT Gamme, COUNT(*) AS NombreProduits
FROM CatalogueSegmente
GROUP BY Gamme
ORDER BY Gamme;
```

Tu dois maintenant lire la requête en deux temps : **étiqueter** les lignes, puis **regrouper** selon cette étiquette. L'alias `Gamme` devient une vraie colonne du résultat de la CTE, réutilisable dans `GROUP BY` de la requête suivante.

Ne confonds pas **structure logique** et **ordre matériel d'exécution** : SQL Server choisit un plan d'exécution, et une CTE ordinaire n'est **pas systématiquement matérialisée** ni calculée une seule fois. Sa fonction première est ici de rendre la requête lisible et maintenable.

## 4. Chaîner deux CTE sans perdre la relation métier

La responsable souhaite le nombre de produits rattachés **par sous-catégorie**, puis ne garder que les sous-catégories ayant au moins 10 fiches. Nous pouvons écrire :

```sql
;WITH ComptageSousCategories AS (
    SELECT s.ProductSubcategoryID,
           s.Name AS SousCategorie,
           COUNT(p.ProductID) AS NombreProduits
    FROM Production.ProductSubcategory AS s
    LEFT JOIN Production.Product AS p
        ON p.ProductSubcategoryID = s.ProductSubcategoryID
    GROUP BY s.ProductSubcategoryID, s.Name
),
SousCategoriesChargees AS (
    SELECT ProductSubcategoryID, SousCategorie, NombreProduits
    FROM ComptageSousCategories
    WHERE NombreProduits >= 10
)
SELECT ProductSubcategoryID, SousCategorie, NombreProduits
FROM SousCategoriesChargees
ORDER BY NombreProduits DESC, ProductSubcategoryID;
```

Deux noms sont définis **dans le même `WITH`**, séparés par une virgule. La seconde CTE lit le résultat de la première : nous pouvons ainsi nommer les deux transformations au lieu d'enfermer l'ensemble dans une sous-requête profonde.

Pourquoi `COUNT(p.ProductID)` plutôt que `COUNT(*)` ? Parce que le `LEFT JOIN` conserve aussi les sous-catégories **sans produit**. Pour ce groupe vide, `COUNT(*)` compterait la ligne conservée par la jointure et retournerait 1 ; `COUNT(p.ProductID)` retourne correctement 0. Ce point a été enseigné au chapitre 10 et reste crucial même quand le SQL est réparti en plusieurs CTE.

**Test :** aucune ligne du résultat final ne doit avoir `NombreProduits < 10`. Le seuil 10 est un critère d'exercice, pas une valeur officielle du modèle AdventureWorks.

## 5. Calculer un indicateur métier en deux étapes

Les commandes AdventureWorks ont une entête et des détails. Pour calculer un **nombre de produits distincts** achetés par commande, nous pouvons regrouper les détails puis joindre les entêtes :

```sql
;WITH ProduitsParCommande AS (
    SELECT d.SalesOrderID,
           COUNT(DISTINCT d.ProductID) AS ReferencesDistinctes,
           SUM(d.OrderQty) AS QuantiteArticles
    FROM Sales.SalesOrderDetail AS d
    GROUP BY d.SalesOrderID
)
SELECT TOP (20)
       h.SalesOrderID,
       h.OrderDate,
       q.ReferencesDistinctes,
       q.QuantiteArticles
FROM Sales.SalesOrderHeader AS h
INNER JOIN ProduitsParCommande AS q
    ON h.SalesOrderID = q.SalesOrderID
ORDER BY h.SalesOrderID;
```

`COUNT(DISTINCT d.ProductID)` compte des **références différentes** ; `SUM(d.OrderQty)` mesure le **nombre d'unités** ; aucune de ces colonnes ne doit être présentée comme « chiffre d'affaires ». L'objectif de la CTE est de travailler d'abord **au niveau de la commande**, puis de joindre une ligne agrégée par identifiant à la table des entêtes, sans multiplier les commandes dans le résultat final.

L'étape 1 transforme un jeu de lignes de détail en **une ligne par commande**. L'étape 2 enrichit ce résultat avec la date. Un `INNER JOIN` écarterait une éventuelle commande sans détail ; si l'analyse exige toutes les entêtes, il faudra décider d'utiliser `LEFT JOIN` et documenter les `NULL`.

## 6. Une CTE récursive : comprendre ancre, répétition, arrêt

La recursion permet de construire un résultat dont une partie utilise **le résultat déjà produit**. Avant de tenter une hiérarchie d'employés ou une nomenclature, nous allons vérifier la mécanique sur une petite série calculée, entièrement en lecture seule :

```sql
;WITH Suite(Niveau) AS (
    SELECT 0                          -- ancre : point de départ
    UNION ALL
    SELECT Niveau + 1                -- membre récursif
    FROM Suite
    WHERE Niveau < 4                 -- condition d'arrêt
)
SELECT Niveau
FROM Suite
ORDER BY Niveau
OPTION (MAXRECURSION 10);
```

**Résultat attendu exactement :** cinq lignes avec les valeurs `0, 1, 2, 3, 4`. L'ancre produit 0 ; le membre récursif utilise la valeur précédente pour calculer la suivante, tant que `Niveau < 4`. Les itérations s'arrêtent quand le membre récursif ne retourne plus de ligne.

Trois détails importants :

1. **`UNION ALL`** relie l'ancre et la partie récursive : on conserve les lignes générées à chaque itération. Une récursion n'est pas simplement un `UNION` de deux listes indépendantes.
2. **La condition d'arrêt** est essentielle. La retirer ou mal la formuler peut produire une boucle récursive incontrôlée.
3. **`OPTION (MAXRECURSION 10)`** est une protection de SQL Server ; l'option figure **après la requête finale**, pas à l'intérieur de la CTE. La limite autorisée par défaut est 100 niveaux de récursion ; ici, la suite s'arrête bien avant.

N'imagine pas que toutes les récursions sont des hiérarchies métier : cette petite suite sert à maîtriser la mécanique avant un cas professionnel.

## 7. Application récursive : parcourir les niveaux d'une nomenclature

AdventureWorks contient une relation entre produits et composants dans `Production.BillOfMaterials`. Une même nomenclature peut être parcourue par niveaux. Avant de programmer une recherche récursive complexe, nous utilisons l'information **directement enregistrée** dans la table, sans prétendre calculer un arbre complet :

```sql
SELECT TOP (12)
       ProductAssemblyID,
       ComponentID,
       BOMLevel,
       PerAssemblyQty
FROM Production.BillOfMaterials
WHERE ProductAssemblyID IS NOT NULL
ORDER BY ProductAssemblyID, BOMLevel, ComponentID;
```

Ce `SELECT` te montre ce qui serait nécessaire pour une vraie exploration : une clé **assemblage**, une clé **composant**, une quantité et un niveau. Une exploration récursive complète exigerait de choisir un assemblage d'origine, de relier `ProductAssemblyID` à `ComponentID` correctement, de respecter les périodes `StartDate` / `EndDate` et de contrôler les cycles ou réutilisations de composants. Nous **n'imposons pas** cette réalisation maintenant : la découverte et les vérifications viennent d'abord.

Pour entraîner une hiérarchie récursive réelle sans dépendre des particularités métier de la nomenclature, utilise l'exemple autonome sûr :

```sql
;WITH Niveaux(Niveau, Libelle) AS (
    SELECT 1, CAST(N'Racine' AS nvarchar(20))
    UNION ALL
    SELECT Niveau + 1, CAST(N'Enfant' AS nvarchar(20))
    FROM Niveaux
    WHERE Niveau < 3
)
SELECT Niveau, Libelle
FROM Niveaux
ORDER BY Niveau
OPTION (MAXRECURSION 10);
```

Le **type** des colonnes doit être compatible entre l'ancre et le membre récursif. Ici `CAST(... AS nvarchar(20))` des deux côtés rend la compatibilité explicite ; ne laisse pas une conversion implicite malheureuse provoquer l'erreur de type fréquent dans les CTE récursives.

## 8. Les erreurs fréquentes des CTE

| Erreur | Pourquoi ça bloque | Correction |
|---|---|---|
| Oublier `;` avant `WITH` après un autre ordre | SQL Server peut interpréter `WITH` comme la suite de l'ordre précédent | Préfixer par `;WITH` ou terminer correctement l'instruction précédente |
| Écrire `SELECT` puis essayer de relire la CTE dans un deuxième `SELECT` | La CTE a une portée d'une seule instruction | Réécrire la définition ou choisir un autre mécanisme |
| Mettre `ORDER BY` dans la définition simple | Le tri interne n'est pas autorisé en général, sauf cas particuliers (`TOP`/`OFFSET`) | Trier dans le `SELECT` final |
| Utiliser `COUNT(*)` après un `LEFT JOIN` pour compter les produits | La ligne conservée par la jointure est comptée même sans produit | `COUNT(p.ProductID)` |
| Utiliser `UNION` au lieu de `UNION ALL` pour la récursion | La forme récursive SQL Server exige `UNION ALL` entre l'ancre et le membre récursif | Utiliser `UNION ALL` |
| Supprimer toute limite de récursion | Risque d'une boucle infinie ou d'un dépassement de la limite par défaut | Prévoir une condition d'arrêt et une `MAXRECURSION` adaptée |

## 9. Méthode professionnelle de lecture

Pour une requête de plusieurs étapes, explique successivement **ce que représente une ligne** dans chaque CTE. Si la première représente un produit, la deuxième une sous-catégorie, et la dernière une commande, garde un œil sur les changements de granularité : ils sont la principale source de doubles comptages.

Tu es maintenant prêt à produire un rapport qui **enchaîne classification, agrégation et filtrage**, sans le transformer en bloc SQL illisible. Les fonctions de fenêtre du chapitre 15 permettront ensuite de calculer des rangs et des comparaisons entre lignes sans réduire chaque groupe à une seule ligne.


## À toi de pratiquer

> [!question]- Atelier 14.1 — Nommer une sélection tarifée
> **Mission.** Écrire une CTE `Tarifes` contenant `ProductID`, `Name` et `ListPrice` pour les produits de prix positif ; n'afficher ensuite que les 10 plus chers.
>
> **Contrôles.** Au plus dix lignes, prix positifs, tri décroissant du prix puis `ProductID`.
>
> > [!tip]- Indice
> > Une CTE simple après `;WITH Tarifes AS (...)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH Tarifes AS (
> >     SELECT ProductID, Name, ListPrice
> >     FROM Production.Product
> >     WHERE ListPrice > 0
> > )
> > SELECT TOP (10) ProductID, Name, ListPrice
> > FROM Tarifes
> > ORDER BY ListPrice DESC, ProductID;
> > ```
> >
> > La CTE fixe la population, le `SELECT` final fixe le classement et la limite. L'instruction suivante ne pourrait plus accéder à `Tarifes`.

> [!question]- Atelier 14.2 — Grouper sans répéter CASE
> **Mission.** Classer les produits en deux segments (`Sans prix` si `ListPrice = 0`, `Autres valeurs` sinon), puis calculer le nombre de produits par segment sans répéter le `CASE` dans `GROUP BY`.
>
> **Contrôles.** La somme des effectifs correspond au nombre de fiches produit.
>
> > [!tip]- Indice
> > Une CTE `Segments` produit `Gamme`, puis la requête externe la regroupe.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH Segments AS (
> >     SELECT ProductID,
> >            CASE WHEN ListPrice = 0 THEN N'Sans prix'
> >                 ELSE N'Autres valeurs' END AS Gamme
> >     FROM Production.Product
> > )
> > SELECT Gamme, COUNT(*) AS Nombre
> > FROM Segments
> > GROUP BY Gamme
> > ORDER BY Gamme;
> > ```
> >
> > `Gamme` est maintenant une colonne disponible dans le résultat nommé, donc la requête extérieure peut l'utiliser librement dans `GROUP BY`.

> [!question]- Atelier 14.3 — Compter les produits par sous-catégorie
> **Mission.** Construire une CTE qui conserve toutes les sous-catégories (même celles sans produit) avec leur effectif ; ne garder dans la requête finale que les groupes d'au moins 5 produits.
>
> **Contrôles.** Chaque groupe retourné possède un effectif >= 5 ; aucune sous-catégorie vide n'est comptée pour 1.
>
> > [!tip]- Indice
> > Utilise `LEFT JOIN`, `COUNT(p.ProductID)`, puis `WHERE Nombre >= 5` **dans la requête externe**.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH Effectifs AS (
> >     SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
> >            COUNT(p.ProductID) AS Nombre
> >     FROM Production.ProductSubcategory AS s
> >     LEFT JOIN Production.Product AS p
> >         ON p.ProductSubcategoryID = s.ProductSubcategoryID
> >     GROUP BY s.ProductSubcategoryID, s.Name
> > )
> > SELECT ProductSubcategoryID, SousCategorie, Nombre
> > FROM Effectifs
> > WHERE Nombre >= 5
> > ORDER BY Nombre DESC, ProductSubcategoryID;
> > ```
> >
> > La CTE fournit une ligne par sous-catégorie et un compte exact de produits. Le filtre externe agit sur l'agrégat déjà nommé ; les sous-catégories sans produit ont 0, pas 1.

> [!question]- Atelier 14.4 — Chaîner deux transformations
> **Mission.** À partir du travail 14.3, ajouter une seconde CTE `SousCategoriesActives` qui ne garde que les groupes d'au moins 10 produits. Trier le résultat final par effectif.
>
> **Contrôles.** Deux CTE dans un seul `WITH` ; la seconde lit la première, sans requête intermédiaire indépendante.
>
> > [!tip]- Indice
> > Sépare les deux définitions par une virgule ; la seconde peut lire `Effectifs`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH Effectifs AS (
> >     SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
> >            COUNT(p.ProductID) AS Nombre
> >     FROM Production.ProductSubcategory AS s
> >     LEFT JOIN Production.Product AS p
> >         ON p.ProductSubcategoryID = s.ProductSubcategoryID
> >     GROUP BY s.ProductSubcategoryID, s.Name
> > ),
> > SousCategoriesActives AS (
> >     SELECT ProductSubcategoryID, SousCategorie, Nombre
> >     FROM Effectifs
> >     WHERE Nombre >= 10
> > )
> > SELECT ProductSubcategoryID, SousCategorie, Nombre
> > FROM SousCategoriesActives
> > ORDER BY Nombre DESC, ProductSubcategoryID;
> > ```
> >
> > La première CTE établit la population et ses comptes, la seconde fixe le seuil métier ; le dernier `SELECT` trie et présente les valeurs.

> [!question]- Atelier 14.5 — Distinguer références et quantités commandées
> **Mission.** Créer `StatsCommandes` avec une ligne par `SalesOrderID`, `COUNT(DISTINCT ProductID)` et `SUM(OrderQty)`, puis joindre `SalesOrderHeader` pour afficher les 15 premières commandes.
>
> **Contrôles.** 15 lignes au plus ; une ligne par identifiant de commande ; `QuantiteArticles` est >= `ReferencesDistinctes` si les quantités sont positives.
>
> > [!tip]- Indice
> > Agrége `SalesOrderDetail` d'abord ; joins les entêtes ensuite.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH StatsCommandes AS (
> >     SELECT SalesOrderID,
> >            COUNT(DISTINCT ProductID) AS ReferencesDistinctes,
> >            SUM(OrderQty) AS QuantiteArticles
> >     FROM Sales.SalesOrderDetail
> >     GROUP BY SalesOrderID
> > )
> > SELECT TOP (15) h.SalesOrderID, h.OrderDate,
> >        s.ReferencesDistinctes, s.QuantiteArticles
> > FROM Sales.SalesOrderHeader AS h
> > INNER JOIN StatsCommandes AS s ON s.SalesOrderID = h.SalesOrderID
> > ORDER BY h.SalesOrderID;
> > ```
> >
> > Le `GROUP BY SalesOrderID` garantit une ligne par commande dans la CTE. La jointure avec les entêtes ne multiplie pas les résultats puisque les deux côtés ont une seule ligne pour la même clé.

> [!question]- Atelier 14.6 — Produire une suite récursive maîtrisée
> **Mission.** Produire exactement la suite de 1 à 6 via une CTE récursive ; ajouter `OPTION (MAXRECURSION 10)`.
>
> **Contrôles.** Six lignes, valeurs 1, 2, 3, 4, 5, 6 dans cet ordre ; pas de lecture de table ni d'écriture.
>
> > [!tip]- Indice
> > Ancre : `SELECT 1`. Partie récursive : `SELECT N + 1 FROM Suite WHERE N < 6`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH Suite(N) AS (
> >     SELECT 1
> >     UNION ALL
> >     SELECT N + 1
> >     FROM Suite
> >     WHERE N < 6
> > )
> > SELECT N FROM Suite
> > ORDER BY N
> > OPTION (MAXRECURSION 10);
> > ```
> >
> > L'ancre crée 1 ; chaque récursion ajoute 1 jusqu'à la valeur 6. `MAXRECURSION` borne la profondeur comme précaution et se place dans la requête finale.

> [!question]- Atelier 14.7 — Éviter un piège de portée
> **Mission.** Exécuter une CTE puis tenter de la lire dans un deuxième `SELECT` distinct. Expliquer l'erreur observée, puis proposer une version fonctionnelle en une seule instruction.
>
> **Contrôles.** Le second `SELECT` isolé ne peut pas accéder au nom ; la solution exécutable définit la CTE juste avant le `SELECT` qui en dépend.
>
> > [!tip]- Indice
> > La portée est d'une seule instruction SQL ; un nouveau `SELECT` requiert une nouvelle CTE.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH ProduitsActifs AS (
> >     SELECT ProductID, Name
> >     FROM Production.Product
> >     WHERE ListPrice > 0
> > )
> > SELECT TOP (5) ProductID, Name
> > FROM ProduitsActifs
> > ORDER BY ProductID;
> > 
> > -- Un second SELECT FROM ProduitsActifs ici échouerait :
> > -- le nom de la CTE n'existe plus à ce stade.
> > ```
> >
> > Ce corrigé ne déclenche pas délibérément une erreur dans le laboratoire principal : la ligne problématique reste en commentaire. La CTE vit seulement jusqu'au premier `SELECT` qui la consomme.

> [!question]- Atelier 14.8 — Analyser les quantités par commande avec une CTE
> **Mission.** Compter les commandes dont le total de quantités `SUM(OrderQty)` atteint au moins 10 unités. Utiliser une CTE `Quantites` pour effectuer les sommes avant le filtre final ; afficher identifiant et quantité.
>
> **Contrôles.** Toutes les quantités affichées sont >= 10, une ligne par commande, ordre décroissant du total puis identifiant.
>
> > [!tip]- Indice
> > Regroupe les lignes de `SalesOrderDetail` par `SalesOrderID`, puis filtre `TotalUnites` dans le `SELECT` externe.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > ;WITH Quantites AS (
> >     SELECT SalesOrderID, SUM(OrderQty) AS TotalUnites
> >     FROM Sales.SalesOrderDetail
> >     GROUP BY SalesOrderID
> > )
> > SELECT SalesOrderID, TotalUnites
> > FROM Quantites
> > WHERE TotalUnites >= 10
> > ORDER BY TotalUnites DESC, SalesOrderID;
> > ```
> >
> > Les lignes détail ont une granularité inférieure à la commande ; la CTE les agrège avant le filtre. Sans cette étape, `WHERE OrderQty >= 10` chercherait une ligne ayant dix unités, ce qui n'est pas équivalent à une commande totalisant dix unités.


## Autoévaluation et validation

Avant de valider, identifie ce que représente **une ligne** dans chaque CTE : produit, sous-catégorie ou commande. Vérifie le `COUNT(p.ProductID)` après jointure externe, la portée d'une seule instruction, et le rôle de la condition d'arrêt de la récursion.

- [ ] **Chapitre 14 validé** : exemples exécutés, ateliers résolus puis contrôlés, erreurs comprises. #suivi-sql-server-lbd

[[Chapitre 13 - Classer les données avec CASE|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Étape 07 - Construire un rapport commercial en plusieurs étapes|Jalon 07]] · [[Chapitre 15 - Analyser avec les fonctions de fenêtre|Chapitre suivant →]]
