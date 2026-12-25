---
title: "Chapitre 10 — Conserver les lignes sans correspondance"
type: chapitre
parcours: sql-server-lbd
partie: 2
ordre: 10
obligatoire: true
tags: [sql-server, adventureworks2025, relations, analyse]
---

# Chapitre 10 — Conserver les lignes sans correspondance

> [!info] Navigation
> [[Chapitre 09 - Comprendre les relations et joindre plusieurs tables|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire de la partie 2]] · [[01 - Tableau de bord|Progression]] · [[Étape 04 - Construire une cartographie des categories et produits|Fil rouge →]]

**Mission métier :** rendre visibles les produits non classés et les personnes sans adresse, sans perdre les éléments de référence.

**Prérequis maîtrisés :** chapitre 09 (`INNER JOIN`, alias de tables, `ON`, cardinalité), et chapitres 01 à 08 pour les filtres et agrégations.

**À la fin du chapitre, tu sauras :** différencier les quatre types de jointures ; écrire un `LEFT JOIN` ; utiliser `IS NULL` pour repérer une non-correspondance ; situer correctement les filtres ; compter sans surestimer.

> [!note] Environnement commun
> Exécute les requêtes dans **AdventureWorks2025 (édition OLTP)**. Les exemples sont en **lecture seule**. Les chiffres exacts dépendent de la sauvegarde et doivent être constatés dans SSMS ; les invariants indiqués dans les contrôles, eux, sont vérifiables.

## 1. Le problème laissé par `INNER JOIN`

Au chapitre 09, la requête `Product INNER JOIN ProductSubcategory` écartait les produits sans correspondance. Pourtant, la responsable du catalogue doit aussi voir les **produits non classés**. La bonne question n'est plus « quelle paire correspond ? », mais « comment conserver toutes les fiches produits, même lorsque l'information complémentaire manque ? ».

| Type de jointure | Lignes garanties | Colonnes de l'autre table si absence de lien |
|---|---|---|
| `INNER JOIN` | seulement les correspondances | aucune ligne |
| `LEFT JOIN` | **toutes** les lignes de gauche | `NULL` |
| `RIGHT JOIN` | **toutes** les lignes de droite | `NULL` |
| `FULL OUTER JOIN` | les lignes des **deux** côtés | `NULL` selon le côté absent |

La table **à préserver** doit guider le choix, pas l'ordre alphabétique de leurs noms. Nous utiliserons le plus souvent `LEFT JOIN`, car il rend la lecture « table de référence à gauche → information facultative à droite » très claire.

Les jointures externes peuvent elles aussi **multiplier des lignes** si plusieurs correspondances existent. `LEFT JOIN` ne signifie pas « exactement une ligne par élément de gauche » : il signifie « ne jamais éliminer un élément de gauche faute de correspondance ».

## 2. `LEFT JOIN` : afficher même les produits sans sous-catégorie

```sql
USE [AdventureWorks2025];

SELECT TOP (20)
       p.ProductID,
       p.Name AS Produit,
       s.Name AS SousCategorie
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
ORDER BY p.ProductID;
```

Chaque fiche de `Production.Product` est conservée. Si aucune sous-catégorie ne correspond, `SousCategorie` apparaît comme `NULL` ; cela ne signifie **pas** que le nom du produit est vide.

Compare deux agrégats indépendants :

```sql
SELECT COUNT(*) AS TousLesProduits
FROM Production.Product;

SELECT COUNT(*) AS TousLesProduitsApresJointure
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID;
```

**Contrôle :** dans ce modèle, les totaux doivent coïncider, car chaque produit pointe vers **au plus une** sous-catégorie. Cette égalité ne serait pas générale pour une jointure sur une table ayant plusieurs correspondances par produit.

Afficher seulement les produits **sans** sous-catégorie :

```sql
SELECT p.ProductID, p.Name
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE s.ProductSubcategoryID IS NULL
ORDER BY p.ProductID;
```

La colonne `s.ProductSubcategoryID` est la **clé de la table jointe**. Son `NULL` dans le résultat indique qu'aucune ligne de sous-catégorie n'a été trouvée. Dans AdventureWorks, certaines fiches portent directement `NULL` dans `p.ProductSubcategoryID`. Le test côté droit est plus général : il repère aussi une éventuelle référence sans correspondance. Aucune écriture en base.

## 3. Le piège principal : un filtre dans `WHERE` peut supprimer les lignes préservées

Ces deux requêtes semblent très proches, mais ne répondent **pas** à la même question :

```sql
-- A. Conserver tous les produits, mais ne joindre que les sous-catégories Road.
SELECT p.ProductID, p.Name, s.Name AS SousCategorieRoad
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
   AND s.Name LIKE N'Road%'
ORDER BY p.ProductID;
```

La condition dans `ON` participe à la recherche de la correspondance. Les produits d'autres sous-catégories restent présents, mais `SousCategorieRoad` vaut `NULL` pour eux.

```sql
-- B. Conserver uniquement les produits dont la sous-catégorie commence par Road.
SELECT p.ProductID, p.Name, s.Name AS SousCategorieRoad
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
WHERE s.Name LIKE N'Road%'
ORDER BY p.ProductID;
```

Dans la requête B, `WHERE` agit **sur le résultat de la jointure**. Pour les produits sans correspondance, `s.Name` est `NULL` : `LIKE` n'est alors pas vrai et la ligne est écartée. La requête B se comporte donc, pour ce critère, comme une jointure interne.

**Méthode de vérification :** compare les `COUNT(*)` des deux variantes avec le nombre total de produits. Dans A, la table de gauche reste intégralement représentée ; dans B, seules les correspondances répondant au filtre subsistent. Ne mets pas indistinctement les filtres dans `ON` ou `WHERE`.

## 4. Compter les éléments rattachés sans inventer un produit

Une responsable souhaite voir **toutes les sous-catégories**, même celles qui n'auraient actuellement aucun produit. Il faut mettre `ProductSubcategory` **à gauche** :

```sql
SELECT s.ProductSubcategoryID,
       s.Name AS SousCategorie,
       COUNT(p.ProductID) AS NombreProduits
FROM Production.ProductSubcategory AS s
LEFT JOIN Production.Product AS p
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
GROUP BY s.ProductSubcategoryID, s.Name
ORDER BY NombreProduits DESC, s.ProductSubcategoryID;
```

Pourquoi `COUNT(p.ProductID)` plutôt que `COUNT(*)` ? Lorsqu'une sous-catégorie n'a **aucun** produit, la jointure externe émet quand même **une ligne de sous-catégorie**, dont les colonnes `p` sont `NULL`. `COUNT(*)` compterait cette ligne et donnerait **1** ; `COUNT(p.ProductID)` ignore le `NULL` et donne correctement **0**.

**Test conceptuel :** une sous-catégorie vide ne doit pas disparaître et son effectif doit être zéro. Il se peut que la sauvegarde ne contienne aucune sous-catégorie vide : le code reste néanmoins correct pour cette situation.

Pour compter les catégories en remontant **toutes les** sous-catégories, tu peux ajouter un `LEFT JOIN Production.ProductCategory AS c` et regrouper par identifiant de catégorie ; chaque changement de cardinalité doit être justifié avant de compter.

## 5. `RIGHT JOIN` et `FULL OUTER JOIN` : savoir les reconnaître

Un `RIGHT JOIN` préserve la table **de droite**. Cette écriture :

```sql
SELECT p.ProductID, p.Name, s.Name AS SousCategorie
FROM Production.ProductSubcategory AS s
RIGHT JOIN Production.Product AS p
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
ORDER BY p.ProductID;
```

préserve les mêmes produits que `Product LEFT JOIN ProductSubcategory`. Pour la maintenance, l'approche `LEFT JOIN` est généralement plus facile à lire : la table métier à préserver apparaît en premier. La différence tient à **l'orientation**, pas aux informations métier.

`FULL OUTER JOIN` garde les lignes ayant une correspondance et celles présentes **uniquement à gauche ou à droite** :

```sql
SELECT p.ProductID, p.Name AS Produit,
       s.ProductSubcategoryID, s.Name AS SousCategorie
FROM Production.Product AS p
FULL OUTER JOIN Production.ProductSubcategory AS s
    ON p.ProductSubcategoryID = s.ProductSubcategoryID
ORDER BY p.ProductID, s.ProductSubcategoryID;
```

Tu pourras rencontrer une fiche produit sans sous-catégorie et une sous-catégorie sans fiche produit. Ne présume **pas** que les deux types d'absence existent dans toutes les éditions d'AdventureWorks. Le nombre de lignes n'est pas nécessairement égal au nombre de produits **plus** le nombre de sous-catégories, puisque les lignes ayant correspondance sont fusionnées.

> [!important] Ne confonds pas absence de liaison et valeur absente
> Après une jointure, `s.Name IS NULL` pourrait aussi être vrai pour une sous-catégorie trouvée dont le nom serait réellement `NULL`. Ici `s.ProductSubcategoryID` (clé de la table droite, non nullable lorsqu'une ligne existe) est un témoin plus sûr pour détecter **une absence de correspondance**.

## 6. Autre usage professionnel : l'annuaire et les adresses e-mail

Une personne d'AdventureWorks peut avoir zéro, une ou plusieurs entrées dans `Person.EmailAddress`. La relation utilise `BusinessEntityID`, pas une égalité sur les noms :

```sql
SELECT TOP (20)
       pe.BusinessEntityID,
       pe.FirstName,
       pe.LastName,
       ea.EmailAddress
FROM Person.Person AS pe
LEFT JOIN Person.EmailAddress AS ea
    ON pe.BusinessEntityID = ea.BusinessEntityID
ORDER BY pe.BusinessEntityID, ea.EmailAddressID;
```

Les personnes sans adresse restent visibles, avec un `NULL` côté `ea`. **Attention :** s'il existe plusieurs adresses pour une personne, elle peut apparaître plusieurs fois. `TOP (20)` limite les **lignes jointes**, pas forcément 20 personnes distinctes.

Pour ne conserver que les personnes sans adresse associée :

```sql
SELECT pe.BusinessEntityID, pe.FirstName, pe.LastName
FROM Person.Person AS pe
LEFT JOIN Person.EmailAddress AS ea
    ON pe.BusinessEntityID = ea.BusinessEntityID
WHERE ea.EmailAddressID IS NULL
ORDER BY pe.BusinessEntityID;
```

Cette technique est parfois appelée *anti-jointure externe*. Au chapitre 11, `NOT EXISTS` permettra d'exprimer la même recherche par une condition d'existence.

## Erreurs à éviter et contrôles

- **Mettre `WHERE s.Name = ...` après un `LEFT JOIN`** alors qu’on veut garder les fiches sans correspondance : le filtre élimine les `NULL`.
- **Compter avec `COUNT(*)`** dans une jointure externe lorsque l’on veut compter des éléments de droite : privilégie `COUNT(p.ProductID)`.
- **Affirmer que `FULL OUTER JOIN` produit nécessairement des lignes isolées des deux côtés** : cela dépend des données.
- **Confondre adresse absente et personne absente** : la table principale est toujours `Person.Person`.

## À toi de pratiquer

> [!question]- Atelier 10.1 — Préserver toutes les fiches produits
> **Mission.** Afficher les 20 premières fiches produits avec `ProductID`, `Produit`, `SousCategorie` ; conserver aussi celles qui n’ont pas de sous-catégorie. Classer par identifiant.

> **Contrôles.** Au plus 20 lignes ; aucune fiche n’est exclue **à cause** d’une absence de sous-catégorie.

> > [!tip]- Indice
> > La table `Product` doit figurer à gauche d’un `LEFT JOIN`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (20) p.ProductID, p.Name AS Produit,
> >        s.Name AS SousCategorie
> > FROM Production.Product AS p
> > LEFT JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > ORDER BY p.ProductID;
> > ```
>
> > `LEFT JOIN` préserve les produits et ajoute la sous-catégorie lorsqu’elle existe. L’absence de correspondance s’affiche par `NULL`, sans supprimer le produit.


> [!question]- Atelier 10.2 — Trouver les produits non classés
> **Mission.** Lister tous les produits qui n’ont **pas de correspondance** dans `Production.ProductSubcategory`. Afficher `ProductID` et `Name`, classés par identifiant.

> **Contrôles.** Si une ligne apparaît, elle n’a pas d’identifiant de sous-catégorie trouvé dans la table droite ; aucun chiffre n’est supposé.

> > [!tip]- Indice
> > Filtre après la jointure par `s.ProductSubcategoryID IS NULL`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name
> > FROM Production.Product AS p
> > LEFT JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > WHERE s.ProductSubcategoryID IS NULL
> > ORDER BY p.ProductID;
> > ```
>
> > Tester la clé côté `s` permet de chercher **l’absence d’une ligne jointe**. `WHERE p.ProductSubcategoryID IS NULL` viserait uniquement l’absence d’identifiant déclaré côté produit.


> [!question]- Atelier 10.3 — Comparer filtre ON et filtre WHERE
> **Mission.** Écrire deux requêtes de comptage sur `Product LEFT JOIN ProductSubcategory`. Dans la première, ne joindre que les noms de sous-catégorie commençant par `Mountain` grâce à `AND s.Name LIKE ...` dans `ON`. Dans la deuxième, déplacer le même critère dans `WHERE`.

> **Contrôles.** Le premier compteur égale le nombre de fiches produits ; le second ne peut pas être supérieur au premier et peut être plus petit.

> > [!tip]- Indice
> > Le critère de jointure reste l’égalité des identifiants dans les deux requêtes.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT COUNT(*) AS ToutesFiches
> > FROM Production.Product AS p
> > LEFT JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> >    AND s.Name LIKE N'Mountain%';
> > 
> > SELECT COUNT(*) AS FichesMountain
> > FROM Production.Product AS p
> > LEFT JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > WHERE s.Name LIKE N'Mountain%';
> > ```
>
> > Dans la première, l’absence de sous-catégorie répondant au motif entraîne seulement des `NULL` côté droit. Dans la seconde, `WHERE` exclut les lignes dont le critère n’est pas vrai.


> [!question]- Atelier 10.4 — Compter correctement les sous-catégories vides
> **Mission.** Afficher toutes les sous-catégories avec leur identifiant, nom et nombre de produits associés ; ordonner par effectif croissant, puis identifiant.

> **Contrôles.** Une sous-catégorie sans produits vaut **0**, pas 1 ; toutes les sous-catégories sont présentes.

> > [!tip]- Indice
> > Mets `ProductSubcategory` à gauche et compte une clé non nullable de `p`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT s.ProductSubcategoryID, s.Name AS SousCategorie,
> >        COUNT(p.ProductID) AS NombreProduits
> > FROM Production.ProductSubcategory AS s
> > LEFT JOIN Production.Product AS p
> >     ON s.ProductSubcategoryID = p.ProductSubcategoryID
> > GROUP BY s.ProductSubcategoryID, s.Name
> > ORDER BY NombreProduits, s.ProductSubcategoryID;
> > ```
>
> > `COUNT(p.ProductID)` ne compte que les produits réellement trouvés. `COUNT(*)` aurait donné 1 pour une sous-catégorie vide en raison de la ligne synthétique de `LEFT JOIN`.


> [!question]- Atelier 10.5 — Réécrire un LEFT JOIN en RIGHT JOIN
> **Mission.** Conserver toutes les fiches produits en écrivant cette fois la **sous-catégorie à gauche et les produits à droite**, avec `RIGHT JOIN`. Afficher `ProductID`, `Produit`, `SousCategorie` et trier par `ProductID`.

> **Contrôles.** Les mêmes lignes métier que dans une jointure gauche équivalente sont préservées ; l’ordre des tables est inversé.

> > [!tip]- Indice
> > `FROM Production.ProductSubcategory AS s RIGHT JOIN Production.Product AS p ...`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, p.Name AS Produit,
> >        s.Name AS SousCategorie
> > FROM Production.ProductSubcategory AS s
> > RIGHT JOIN Production.Product AS p
> >     ON s.ProductSubcategoryID = p.ProductSubcategoryID
> > ORDER BY p.ProductID;
> > ```
>
> > `RIGHT JOIN` garantit toutes les lignes de la table de droite (`p`). Réécrire en `LEFT JOIN` permet généralement de rendre la table de référence plus visible.


> [!question]- Atelier 10.6 — Observer les deux côtés d’un FULL JOIN
> **Mission.** Afficher les identifiants des produits et des sous-catégories issus d’un `FULL OUTER JOIN`, classés par `p.ProductID` puis `s.ProductSubcategoryID`. Expliquer les trois formes possibles d’une ligne.

> **Contrôles.** Chaque ligne est soit une correspondance, soit un produit isolé, soit une sous-catégorie isolée ; l’existence de ces trois cas dépend des données.

> > [!tip]- Indice
> > Reprends le `ON` des autres ateliers et remplace `LEFT JOIN` par `FULL OUTER JOIN`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT p.ProductID, s.ProductSubcategoryID
> > FROM Production.Product AS p
> > FULL OUTER JOIN Production.ProductSubcategory AS s
> >     ON p.ProductSubcategoryID = s.ProductSubcategoryID
> > ORDER BY p.ProductID, s.ProductSubcategoryID;
> > ```
>
> > `FULL OUTER JOIN` ne supprime ni le côté gauche ni le côté droit pour cause d’absence de lien. Un identifiant `NULL` dans l’un des résultats signifie qu’aucune ligne correspondante n’a été trouvée de ce côté.


> [!question]- Atelier 10.7 — Conserver les personnes sans adresse connue
> **Mission.** Afficher au plus 25 personnes avec `BusinessEntityID`, `FirstName`, `LastName` et leur adresse e-mail éventuelle ; trier par identifiant de personne puis identifiant d’adresse.

> **Contrôles.** Personnes sans email conservées ; plusieurs lignes par personne restent possibles si plusieurs adresses existent.

> > [!tip]- Indice
> > La liaison est `pe.BusinessEntityID = ea.BusinessEntityID`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (25) pe.BusinessEntityID, pe.FirstName,
> >        pe.LastName, ea.EmailAddress
> > FROM Person.Person AS pe
> > LEFT JOIN Person.EmailAddress AS ea
> >     ON pe.BusinessEntityID = ea.BusinessEntityID
> > ORDER BY pe.BusinessEntityID, ea.EmailAddressID;
> > ```
>
> > L’identifiant de personne sert à relier les tables. Il peut y avoir plusieurs adresses pour une personne ; ne prétends pas qu’une ligne jointe équivaut forcément à une personne unique.


## Défi de compréhension

**Diagnostic :** une sous-catégorie ne possède aucun produit. Dans le rapport des sous-catégories établi avec `LEFT JOIN`, pourquoi `COUNT(*)` peut-il renvoyer 1 alors que `COUNT(p.ProductID)` renvoie 0 ? Donne une explication avant de rouvrir le corrigé.

## Sources pour vérifier la syntaxe

[Microsoft — jointures externes et rôle de `ON`/`WHERE`](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/from-transact-sql?view=sql-server-ver17)

- [ ] **Chapitre 10 validé** : tous les ateliers résolus, requêtes testées et résultats interprétés. #suivi-sql-server-lbd

**Avant le chapitre 11 :** [[Étape 04 - Construire une cartographie des categories et produits|Réaliser le jalon 04]] · puis [[Chapitre 11 - Interroger avec des sous-requêtes|Continuer →]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]]
