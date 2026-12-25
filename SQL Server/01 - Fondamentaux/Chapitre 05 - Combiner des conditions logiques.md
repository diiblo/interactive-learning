---
title: "Chapitre 05 — Combiner des conditions avec AND, OR et NOT"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 5
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 05 — Combiner des conditions avec `AND`, `OR` et `NOT`

> [!info] Navigation
> [[Chapitre 04 - Filtrer avec WHERE|← Chapitre 04]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 06 - Recherches avec IN BETWEEN LIKE et NULL|Chapitre 06 →]]

**Mission :** traduire un besoin métier contenant « et », « ou », « sauf » en une expression T-SQL précise, et justifier les parenthèses utilisées.

**Prérequis :** chapitres 01 à 04 : une requête `SELECT` sur une table, une condition `WHERE`, un tri stable. **`IN`, `LIKE`, `BETWEEN` et `IS NULL` seront introduits au chapitre 06**, pas dans les exercices de ce chapitre.

**Compétences :** maîtriser `AND`, `OR`, `NOT`, la priorité des opérateurs, les parenthèses, et anticiper le comportement des valeurs absentes lors de la négation.

## 1. Transformer une phrase métier en conditions

Au chapitre 04, une requête permettait de demander les produits noirs. Mais le responsable du catalogue te dit maintenant : « Montre-moi les produits noirs **dont le prix dépasse 500** ». Il y a **deux critères à vérifier simultanément**.

```sql
USE [AdventureWorks2025];

SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color = 'Black' AND ListPrice > 500
ORDER BY ListPrice DESC, ProductID ASC;
```

L'opérateur `AND` signifie que la ligne est retenue **si les deux comparaisons sont vraies**. Un article noir à 200 ne passe pas ; un article rouge à 900 ne passe pas ; un article noir à 900 passe.

| Produit imaginaire | Noir ? | Prix > 500 ? | Avec `AND` ? |
|---|---|---|---|
| Article A, noir à 900 | Oui | Oui | Retenu |
| Article B, noir à 200 | Oui | Non | Rejeté |
| Article C, rouge à 900 | Non | Oui | Rejeté |

*Les trois lignes ci-dessus sont un exemple logique pour comprendre l'opérateur, pas des résultats prétendument lus dans AdventureWorks2025.*

## 2. `AND` : toutes les conditions sont obligatoires

La bonne question à se poser est : « Cette ligne respecte-t-elle **chacune** des contraintes ? »

```sql
SELECT TOP (10) ProductID, Name, ListPrice, Color
FROM Production.Product
WHERE ListPrice >= 300 AND Color = 'Red'
ORDER BY ListPrice DESC, ProductID ASC;
```

Cette requête conserve les produits dont le prix vaut **au moins 300** et dont la couleur vaut `Red`. Une seule condition vraie ne suffit pas. `TOP (10)` plafonne ensuite le classement.

**Erreur courante :** SQL ne permet pas `WHERE Color = 'Red' AND 'Black'` pour chercher les deux couleurs. Chaque membre doit former une véritable condition. Pour plusieurs valeurs possibles, apprends d'abord `OR`, puis la forme plus concise `IN` au chapitre 06.

## 3. `OR` : au moins une condition est vraie

« Montre-moi les produits rouges **ou** les produits bleus. »

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color = 'Red' OR Color = 'Blue'
ORDER BY ProductID ASC;
```

Une ligne est conservée si **au moins une** comparaison vaut vrai. `OR` est **inclusif** : si deux conditions indépendantes sont vraies, cela reste une ligne retenue. Ici, une couleur unique ne peut généralement pas être à la fois `Red` et `Blue`, mais la définition générale compte pour la suite.

> [!note] L'anglais de SQL est précis
> `AND` : toutes les conditions ; `OR` : une condition **ou plusieurs**. Ne confonds pas le « ou » inclusif de SQL avec un choix exclusif du langage courant.

## 4. Mélanger `AND` et `OR` : le piège le plus fréquent

Lis ce besoin : « Les produits **noirs ou rouges**, et dont le prix dépasse 500. »

Voici une requête **incorrecte pour ce besoin** :

```sql
-- NE satisfait PAS le besoin métier décrit.
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color = 'Black' OR Color = 'Red' AND ListPrice > 500;
```

Pourquoi ? En T-SQL, **`AND` est prioritaire sur `OR`**. Le moteur traite logiquement l'expression comme :

```sql
WHERE Color = 'Black' OR (Color = 'Red' AND ListPrice > 500)
```

**Conséquence :** les produits noirs peuvent apparaître même si leur prix ne dépasse pas 500, car la condition sur le prix s'applique seulement à la branche rouge.

L'intention correcte est :

```sql
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE (Color = 'Black' OR Color = 'Red')
  AND ListPrice > 500
ORDER BY ListPrice DESC, ProductID ASC;
```

Les parenthèses indiquent que le choix de la **couleur** est un groupe ; l'autre critère, le prix, doit s'appliquer à **tous les produits retenus**.

| Couleur | Prix | Sans parenthèses | Avec parenthèses |
|---|---:|---|---|
| Black | 100 | Retenu par erreur | Exclu |
| Red | 600 | Retenu | Retenu |
| Blue | 800 | Exclu | Exclu |

*Il s'agit de cas de démonstration, et non de données extraites du serveur.*

### Priorité pratique

Dans les conditions du cours, l'ordre de priorité usuel est : **`NOT` avant `AND`, et `AND` avant `OR`**. Les comparaisons constituent elles-mêmes les conditions élémentaires. Quand une phrase métier contient des choix et des contraintes cumulées, **écris des parenthèses explicites** : c'est plus lisible, même si tu connais les règles de priorité.

## 5. `NOT` : inverser une condition

Supposons : « Afficher les produits dont le prix **n'est pas strictement supérieur à 100**. »

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE NOT (ListPrice > 100)
ORDER BY ListPrice ASC, ProductID ASC;
```

`NOT` inverse le résultat de la condition placée entre parenthèses. Pour une valeur numérique **non manquante**, `NOT (ListPrice > 100)` correspond à `ListPrice <= 100`.

```sql
-- Variante simple pour les prix non NULL.
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice <= 100
ORDER BY ListPrice ASC, ProductID ASC;
```

`NOT` est utile quand la condition à exclure devient plus complexe. Il ne faut toutefois pas affirmer qu'il transforme une valeur inconnue en vrai : le cas `NULL` mérite une explication à part.

## 6. Les valeurs absentes : une courte introduction à `UNKNOWN`

La colonne `Color` peut être `NULL`. Un `NULL` n'est ni le texte `'NULL'` ni une couleur ordinaire. Lorsque SQL Server compare une valeur inconnue à `'Black'`, le résultat peut être **inconnu**, et non faux.

Considère :

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE NOT (Color = 'Black')
ORDER BY ProductID ASC;
```

Cette requête **ne constitue pas** une liste garantie de « tous les produits sauf les noirs, y compris les couleurs manquantes » : les valeurs `NULL` ne sont pas retenues par cette comparaison. Pour sélectionner ou exclure explicitement les valeurs manquantes, le chapitre 06 introduira `IS NULL` et `IS NOT NULL`.

**Règle de sécurité pour ce chapitre :** les exercices de négation portent sur la colonne numérique `ListPrice`, qui est définie non nullable dans le schéma standard d'AdventureWorks, ou demandent seulement un résultat ne nécessitant pas d'inclure les `NULL`.

## 7. Il ne faut pas compter sur le court-circuit des conditions

Même si la phrase « A et B » semble indiquer qu'on pourrait s'arrêter quand A est faux, **l'ordre d'évaluation effective des conditions n'est pas un contrat à utiliser pour éviter une erreur de calcul**. SQL Server peut transformer et réorganiser certaines expressions lors de l'optimisation. Nos exercices utilisent des comparaisons simples, sans conversion dangereuse placée « derrière » un opérateur logique.

## 8. Ateliers progressifs — traduire des demandes réelles

> [!question]- Atelier 05.1 — Produits noirs et tarif minimum
> **À faire :** afficher `ProductID`, `Name`, `Color`, `ListPrice` pour les produits `Black` avec un prix **strictement supérieur à 500**. Trier par prix décroissant puis `ProductID` croissant.
>
> **Vérification :** toutes les lignes satisfont **les deux** conditions ; quatre colonnes ; tri déterministe.
>
> > [!tip]- Indice
> > Deux comparaisons réunies par `AND`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, Color, ListPrice
> > FROM Production.Product
> > WHERE Color = 'Black' AND ListPrice > 500
> > ORDER BY ListPrice DESC, ProductID ASC;
> > ```
> > `AND` exige que la couleur et le seuil soient satisfaits sur **la même ligne**. Le tri ne change pas les critères de sélection.

> [!question]- Atelier 05.2 — Deux couleurs acceptées
> **À faire :** afficher les identifiants, noms et couleurs des produits dont `Color` vaut **`Red` ou `Blue`**, dans l'ordre de `ProductID`.
>
> **Vérification :** une ligne renvoyée doit satisfaire au moins un des deux tests d'égalité ; aucun test de prix n'est demandé.
>
> > [!tip]- Indice
> > La colonne `Color` doit apparaître dans **les deux** comparaisons reliées par `OR`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, Color
> > FROM Production.Product
> > WHERE Color = 'Red' OR Color = 'Blue'
> > ORDER BY ProductID ASC;
> > ```
> > `OR` retient toute ligne dont la couleur satisfait l'une des deux égalités ; cette écriture sera condensée avec `IN` au chapitre suivant.

> [!question]- Atelier 05.3 — Éviter un piège de parenthèses
> **À faire :** les produits `Red` **ou** `Black` sont acceptés **uniquement** s'ils coûtent au moins 800. Affiche `ProductID`, `Name`, `Color`, `ListPrice` et trie par prix décroissant, puis par identifiant.
>
> **Vérification :** aucune ligne à moins de 800, **quelle que soit sa couleur**.
>
> > [!tip]- Indice
> > Entoure le choix de couleur par des parenthèses avant d'ajouter `AND`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, Color, ListPrice
> > FROM Production.Product
> > WHERE (Color = 'Red' OR Color = 'Black')
> >   AND ListPrice >= 800
> > ORDER BY ListPrice DESC, ProductID ASC;
> > ```
> > Les parenthèses réunissent les **couleurs possibles** ; `AND` applique ensuite le seuil à **chacune**. Sans parenthèses, les produits rouges pourraient contourner la contrainte de prix.

> [!question]- Atelier 05.4 — Inverser un seuil
> **À faire :** afficher `ProductID`, `Name`, `ListPrice` pour les produits qui **ne dépassent pas strictement 100**. Emploie explicitement `NOT`, puis trie par prix croissant et identifiant croissant.
>
> **Vérification :** chaque prix est inférieur ou égal à 100. Le mot-clé `NOT` doit être visible dans la requête.
>
> > [!tip]- Indice
> > Négation d'une condition placée dans des parenthèses : `NOT ( ... )`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ListPrice
> > FROM Production.Product
> > WHERE NOT (ListPrice > 100)
> > ORDER BY ListPrice ASC, ProductID ASC;
> > ```
> > L'ensemble des prix qui ne satisfont pas le test strictement supérieur est celui des prix inférieurs ou égaux à 100, pour cette colonne numérique non nullable.

> [!question]- Atelier 05.5 — Filtrer un annuaire par deux types métier
> **À faire :** dans `Person.Person`, afficher **au plus 15** fiches dont `PersonType` vaut `EM` **ou** `SP`, avec `BusinessEntityID`, `FirstName`, `LastName`, `PersonType`. Trier par identifiant croissant.
>
> **Vérification :** les codes affichés sont l'un des deux demandés, sans jointure ni fonction nouvelle.
>
> > [!tip]- Indice
> > Reprends les comparaisons texte de `WHERE` et rassemble-les par `OR` ; `TOP (15)` limite l'affichage.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (15) BusinessEntityID, FirstName, LastName, PersonType
> > FROM Person.Person
> > WHERE PersonType = 'EM' OR PersonType = 'SP'
> > ORDER BY BusinessEntityID ASC;
> > ```
> > Les deux codes sont testés **sur la même colonne**. Le résultat est plafonné à 15 lignes, et l'identifiant fixe lesquelles apparaissent d'abord.

## 9. Vérifier sa compréhension

1. Dans une recherche de couleur et de prix, pourquoi `OR` serait-il insuffisant si les **deux** contraintes sont obligatoires ?
2. Que vaut logiquement `A OR B AND C` si l'on n'ajoute aucune parenthèse ?
3. Pourquoi `NOT (Color = 'Black')` ne garantit-il pas la présence des produits dont la couleur est manquante ?
4. Le moteur SQL exécute-t-il nécessairement la condition de gauche avant celle de droite ?

> [!success]- Réponses expliquées
> 1. `OR` exige seulement l'une des deux contraintes ; `AND` les impose ensemble. 2. `A OR (B AND C)` à cause de la priorité de `AND`. 3. Une comparaison impliquant `NULL` peut produire `UNKNOWN` ; `NOT UNKNOWN` reste inconnu. 4. Non : l'optimiseur peut modifier l'ordre de traitement ; on ne doit pas utiliser cet ordre comme une protection.

## 10. Sources de référence

- [Microsoft Learn — Opérateurs logiques T-SQL](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/logical-operators-transact-sql?view=sql-server-ver17)
- [Microsoft Learn — Précédence des conditions de recherche](https://learn.microsoft.com/fr-fr/sql/t-sql/queries/search-condition-transact-sql?view=sql-server-ver17)

- [x] **Chapitre 05 validé** : cinq ateliers réussis, priorité de `AND` et `OR` comprise. #suivi-sql-server-lbd ✅ 2026-11-18

**Suite :** [[Chapitre 06 - Recherches avec IN BETWEEN LIKE et NULL|Rechercher des listes, plages et motifs →]]
