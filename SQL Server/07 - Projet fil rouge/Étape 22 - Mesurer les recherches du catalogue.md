---
title: "Étape 22 — Mesurer les recherches du catalogue"
type: jalon
parcours: sql-server-lbd
partie: 5
ordre: 22
prerequis: 30
obligatoire: true
tags: [sql-server, fil-rouge, pratiques-professionnelles]
---

# Étape 22 — Mesurer les recherches du catalogue

> [!info] Fil rouge — obligatoire
> [[Chapitre 30 - Mesurer et optimiser les requêtes|Chapitre 30]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** Le service informatique veut comprendre le comportement de recherches préfixe dans un catalogue de taille contrôlée avant de demander un nouvel index.

**Environnement :** `LBD_GestionCommerciale`. La base `AdventureWorks2025` n'est jamais modifiée. Ce jalon se réalise après le chapitre **30**.

## Cahier des charges

1. Vérifier que `Ex30_ProduitPerf` contient 2 000 références après préparation avec le script 72.
2. Comparer un filtre de préfixe `LIKE` et un filtre `LEFT(...)`, sur le **même préfixe**.
3. Activer `STATISTICS IO`, noter les lectures observées et capturer le plan réel si les permissions le permettent.
4. Lire l'état actuel de Query Store, sans changer sa configuration.
5. Produire une recommandation conditionnelle (« à tester sur la charge réelle »), pas un gain promis.

## Recette obligatoire

| Vérification | Critère |
|---|---|
| Résultats des deux filtres | Mêmes références, ordre trié si demandé |
| IO | Deux relevés issus de SSMS, pas de chiffres inventés |
| Plan | Opérateur réellement observé, avec plan estimé et réel distingués |
| Query Store | État affiché ou manque de permission consigné |
| Risque | Aucune écriture dans `AdventureWorks2025` ou les tables métier |

> [!question]- Travail autonome — Jalon 22
> Construis la solution dans `Jalon22.sql`, prépare les relevés de test et explique les décisions techniques. Consulte le corrigé seulement après une première tentative.

> [!tip]- Indice
> Décompose les responsabilités et vérifie le résultat intermédiaire avant l'étape suivante. Ne modifie aucune commande historique pour satisfaire le test.

> [!success]- Corrigé expliqué — Jalon 22
> ```sql
> SET STATISTICS IO ON;
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
>  WHERE CodeProduit LIKE N'PERF-01%' ORDER BY CodeProduit;
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf
>  WHERE LEFT(CodeProduit,7)=N'PERF-01' ORDER BY CodeProduit;
> SET STATISTICS IO OFF;
> SELECT actual_state_desc FROM sys.database_query_store_options;
> ```
>
> **Pourquoi :** Les deux requêtes sont fonctionnellement équivalentes pour le code formaté. Leurs chemins d’accès et lectures peuvent différer selon l’index, les statistiques et la machine.
>
> **Script de référence :** `74 - Fil rouge diagnostic de recherche catalogue.sql`. Les extraits sont destinés à SSMS, mais cette livraison n'a pas été exécutée sur un serveur SQL Server 2025.

**Livrables :** Un tableau de mesures, deux captures de plans si possibles et une recommandation nuancée.

- [ ] **Jalon 22 validé** : fonctionnalité, tests et limites documentés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
