---
title: "Projet 02 — Rapport qualité du catalogue"
type: projet
parcours: sql-server-lbd
partie: 1
ordre: 2
obligatoire: false
prerequis: 8
tags: [sql-server, adventureworks2025, projet-facultatif]
---

# Projet facultatif 02 — Rapport qualité du catalogue

**Objectif :** remettre à la responsable qualité un mini-rapport SQL sur les fiches de `Production.Product`. Il s'agit d'un **audit exploratoire**, pas d'une correction automatique. Après le chapitre 08, tu possèdes les outils nécessaires pour produire des indicateurs par groupes sans jointure.

**Déblocage :** après le chapitre 08. Ce projet est **facultatif** : il n'entre pas dans le pourcentage obligatoire.

## Livrables

Un fichier `Qualite_Catalogue_AdventureWorks.sql` contenant **quatre requêtes**, ainsi qu'une page de synthèse expliquant ce qui est connu, ce qui reste incertain et ce qui demanderait une analyse des commandes.

1. **Renseignement des couleurs :** présenter sur une ligne le nombre de fiches totales et le nombre avec couleur connue. Dans une requête séparée, compter les fiches sans couleur. Vérifier l'égalité entre les deux sous-ensembles et le total.
2. **Répartition des produits finis :** afficher `FinishedGoodsFlag` et `NombreProduits`, classés par valeur croissante. Attention : un produit fini n'est pas nécessairement disponible en stock.
3. **Prix moyens par catégorie de couleur :** seulement pour les fiches de prix positif, afficher la couleur brute, le nombre et le prix moyen sur deux décimales. Trier par couleur croissante. Conserver le groupe `NULL` s'il contient des fiches tarifées.
4. **Groupes à contrôler en priorité :** afficher les **10 premiers groupes couleur + produit fini** ayant **au moins cinq références** au prix strictement positif. Colonnes `Color`, `FinishedGoodsFlag`, `NombreProduits`. Trier par effectif décroissant, puis `Color` et `FinishedGoodsFlag` croissants.

## Contrôle qualité

- N'utilise aucune mise à jour, suppression, vue ni table nouvelle.
- Vérifie que chaque effectif décrit précisément ses lignes : **toutes** les fiches ou seulement celles de prix positif.
- Présente les catégories `NULL` sans les confondre avec les chaînes vides.
- Ne parle pas de **ventes**, de **chiffre d'affaires** ou de **stocks** sans avoir consulté les tables correspondantes.

> [!tip]- Indices pour le rendre autonome
> La mission 1 demande **deux requêtes** pour éviter `CASE`. La mission 2 se résout avec `GROUP BY FinishedGoodsFlag`. La 3 combine `WHERE`, `GROUP BY` et `AVG` arrondi. La 4 combine deux colonnes dans `GROUP BY`, puis `HAVING` et `TOP`.

> [!success]- Corrigé SQL complet et justification
> ```sql
> USE [AdventureWorks2025];
>
> -- 1a. Total et fiches avec couleur.
> SELECT COUNT(*) AS TotalProduits,
>        COUNT(Color) AS ProduitsAvecCouleur
> FROM Production.Product;
>
> -- 1b. Fiches sans couleur.
> SELECT COUNT(*) AS ProduitsSansCouleur
> FROM Production.Product
> WHERE Color IS NULL;
>
> -- 2. Répartition selon l'indicateur de produit fini.
> SELECT FinishedGoodsFlag, COUNT(*) AS NombreProduits
> FROM Production.Product
> GROUP BY FinishedGoodsFlag
> ORDER BY FinishedGoodsFlag ASC;
>
> -- 3. Prix positifs par couleur.
> SELECT Color,
>        COUNT(*) AS NombreProduits,
>        CAST(ROUND(AVG(ListPrice), 2) AS decimal(12,2)) AS PrixMoyen
> FROM Production.Product
> WHERE ListPrice > 0
> GROUP BY Color
> ORDER BY Color ASC;
>
> -- 4. Combinaisons de catégories significatives.
> SELECT TOP (10) Color, FinishedGoodsFlag,
>        COUNT(*) AS NombreProduits
> FROM Production.Product
> WHERE ListPrice > 0
> GROUP BY Color, FinishedGoodsFlag
> HAVING COUNT(*) >= 5
> ORDER BY NombreProduits DESC, Color ASC, FinishedGoodsFlag ASC;
> ```
>
> **1.** Les deux `COUNT` de la première requête et le compteur de couleurs absentes permettent de contrôler la couverture des fiches. **2.** Le flag distingue des catégories produit, sans notion de quantité disponible. **3.** Chaque moyenne résume une couleur après sélection des prix positifs. **4.** Le classement combine seuil de groupe, effectif et ordre stable ; des couleurs `NULL` peuvent figurer dans le résultat. Aucune requête ne modifie la sauvegarde.

## Format recommandé du compte rendu

Pour chaque résultat, renseigne : **constat chiffré dans ton SSMS**, interprétation prudente, contrôle de cohérence, question à poser au métier. Par exemple, « des fiches ont une couleur manquante » ne suffit pas à affirmer « la saisie est incorrecte » : certains produits peuvent légitimement ne pas avoir de couleur.

- [ ] **Projet 02 validé** : quatre analyses et un rapport interprété, facultatif. #suivi-sql-server-lbd

[[Chapitre 08 - Regrouper et résumer les données|← Chapitre 08]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]]
