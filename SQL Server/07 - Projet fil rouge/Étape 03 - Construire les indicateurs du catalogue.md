---
title: "Fil rouge — Étape 03 : les indicateurs du catalogue"
type: jalon
parcours: sql-server-lbd
partie: 1
ordre: 3
obligatoire: true
prerequis: 8
tags: [sql-server, adventureworks2025, projet-fil-rouge]
---

# Fil rouge — Étape 03 : construire les indicateurs du catalogue

**Contexte :** après la [[Étape 01 - Construire une vitrine AdventureWorks|vitrine de produits]] et le [[Étape 02 - Construire un moteur de recherche du catalogue|moteur de recherche]], la responsable commerciale demande un document bref présentant la qualité du catalogue et sa répartition par catégories.

> [!info] Déblocage
> À réaliser après les **chapitres 07 et 08**. Ce jalon exige seulement les fonctions de calcul et d'agrégation étudiées, plus `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY` et `TOP`. **Pas de jointure, de vue, de variable ni de modification de données.**

## Livrables

Crée `Indicateurs_AdventureWorks_Etape03.sql` comportant **cinq requêtes indépendantes**, puis une note `Lecture_Indicateurs_Etape03.md` expliquant les résultats. La base est `AdventureWorks2025` OLTP ; toutes les requêtes sont en lecture seule.

1. **Taille du catalogue** : une ligne avec `NombreProduits`, `ProduitsAvecCouleur` et `CouleursDistinctes`, à partir de `Production.Product`.
2. **Prix du catalogue** : une ligne pour les produits avec `ListPrice` strictement positif ; afficher `NombreTarifes`, `PrixMin`, `PrixMax` et `PrixMoyen` au type `decimal(12,2)`.
3. **Répartition par couleur** : `Color` et `NombreProduits` ; une ligne par couleur, **`NULL` conservé** ; trier par effectif décroissant, puis couleur croissante.
4. **Annuaire par type de personne** : `PersonType` et `NombrePersonnes`, classés par code de catégorie croissant. Ce tableau ne constitue pas un décompte d'employés : `Person.Person` comprend plusieurs types de personnes.
5. **Couleurs tarifées significatives** : les **5 premiers groupes de couleur** disposant d'au moins **10 produits dont le prix catalogue est positif** ; afficher `Color`, `NombreTarifes` et `PrixMoyen` à deux décimales. Trier par effectif décroissant, puis couleur croissante.

## Tests de recette

| Requête | Contrôle à effectuer | Limite à expliquer |
|---|---|---|
| Taille | `CouleursDistinctes` ≤ `ProduitsAvecCouleur` ≤ `NombreProduits` | Une couleur manquante n'est pas forcément une erreur |
| Prix | Minimum positif, moyenne comprise entre minimum et maximum si produits présents | Somme et moyenne de tarifs ne prouvent aucune vente |
| Répartition | La somme des groupes égale le total des produits | Le groupe `NULL` fait partie du catalogue |
| Annuaire | Les groupes couvrent toutes les catégories présentes dans `Person.Person` | Ne pas confondre personnes et salariés |
| Top couleurs tarifées | Au plus 5 groupes, tous d'effectif ≥ 10 parmi les produits tarifés | `TOP` agit **après** le classement des groupes |

> [!tip]- Décomposer le problème
> La requête 1 tient dans un `SELECT` avec trois `COUNT`. Pour la 2, le filtre `WHERE ListPrice > 0` précède les agrégats. Les 3 et 4 ont un `GROUP BY`. La requête 5 ajoute `HAVING COUNT(*) >= 10`, puis `TOP (5)` et un `ORDER BY` déterministe.

> [!success]- Corrigé complet, avec interprétation
> ```sql
> USE [AdventureWorks2025];
>
> -- 1. Taille et qualité de renseignement du catalogue.
> SELECT COUNT(*) AS NombreProduits,
>        COUNT(Color) AS ProduitsAvecCouleur,
>        COUNT(DISTINCT Color) AS CouleursDistinctes
> FROM Production.Product;
>
> -- 2. Prix catalogue des références tarifées.
> SELECT COUNT(*) AS NombreTarifes,
>        MIN(ListPrice) AS PrixMin,
>        MAX(ListPrice) AS PrixMax,
>        CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
> FROM Production.Product
> WHERE ListPrice > 0;
>
> -- 3. Répartition de toutes les fiches, y compris les couleurs absentes.
> SELECT Color, COUNT(*) AS NombreProduits
> FROM Production.Product
> GROUP BY Color
> ORDER BY NombreProduits DESC, Color ASC;
>
> -- 4. Catégories de personnes, pas uniquement salariés.
> SELECT PersonType, COUNT(*) AS NombrePersonnes
> FROM Person.Person
> GROUP BY PersonType
> ORDER BY PersonType ASC;
>
> -- 5. Cinq groupes bien représentés parmi les références tarifées.
> SELECT TOP (5) Color,
>        COUNT(*) AS NombreTarifes,
>        CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
> FROM Production.Product
> WHERE ListPrice > 0
> GROUP BY Color
> HAVING COUNT(*) >= 10
> ORDER BY NombreTarifes DESC, Color ASC;
> ```
>
> **Requête 1 :** les trois compteurs répondent à des questions différentes ; le nombre de couleurs distinctes n'est pas le nombre de produits colorés. **Requête 2 :** la moyenne est calculée uniquement sur les produits avec tarif strictement positif ; elle ne représente pas une transaction. **Requête 3 :** le `GROUP BY` conserve les couleurs absentes comme catégorie brute. **Requête 4 :** `PersonType` est un code de catégorie de personne et ne doit pas être interprété uniformément comme « employé ». **Requête 5 :** le filtre prix agit avant le regroupement ; le seuil s'applique aux groupes ; le tri et `TOP` définissent ensuite le classement.
>
> Les valeurs numériques dépendant de la sauvegarde **doivent être relevées dans SSMS** : ce corrigé ne les invente pas.

## Présenter les conclusions

La note de synthèse contiendra cinq petits paragraphes, un par requête : **question métier → SQL utilisé → valeur observée → limite d'interprétation**. Pour les deux répartitions, indique les noms de catégories réellement observés ; n'invente pas les groupes absents. Termine par une proposition de prochaine étape : relier catalogue, commandes et quantités vendues **lorsque les jointures auront été étudiées**.

- [ ] **Étape 03 validée** : cinq indicateurs produits, contrôlés et commentés sans confusion avec les ventes. #suivi-sql-server-lbd

[[Chapitre 08 - Regrouper et résumer les données|← Chapitre 08]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]]
