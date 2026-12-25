---
title: "Laboratoires avancés — Fonctions, transactions, triggers et SQL dynamique"
type: guide
parcours: sql-server-lbd
partie: 4
tags: [sql-server, exercices, laboratoires, securite]
---

# Laboratoires avancés — Chapitres 25 à 28

Ce guide recense les **noms exacts** des nouveaux fichiers `.sql`. Il complète [[00 - Sommaire de la programmation T-SQL|le sommaire de la partie 4]]. Les exercices SQL s'exécutent sur `LBD_GestionCommerciale`, **jamais** sur `AdventureWorks2025` : la base officielle reste dédiée à la lecture et à l'analyse.

## Préparation

1. À partir d'une base de laboratoire neuve, exécute successivement les scripts `31 - Preparation base de laboratoire.sql`, `32 - Tables et contraintes du laboratoire.sql` et `33 - Donnees de demonstration du laboratoire.sql`.
2. Vérifie les commandes `COM-001` et `COM-002` et leurs montants historiques ; ne suppose jamais que les `IDENTITY` sont des numéros constants.
3. N'exécute pas les scripts d'essais de modification avant d'avoir terminé le chapitre correspondant ; les scripts de migration plus anciens (`37`, `40`, `42`) possèdent leurs propres avertissements.

## Chapitre 25 — Fonctions utilisateur

| Script | Quand l'ouvrir | Effet |
|---|---|---|
| `55 - Fonctions scalaires et tabulaires.sql` | Démonstrations et ateliers 1 à 7 | Crée/remplace trois fonctions d'apprentissage |
| `56 - Fil rouge fonctions detail commercial.sql` | Jalon 17 | Crée une fonction table de détail commercial |
| `57 - Recette fonctions et NULL.sql` | Contrôle final du chapitre | Lecture seule, cas `NULL`, commandes absentes et totaux connus |

**Vérifications clés :** valeur scalaire `2 × 39,90`, ligne historique calculée pour `COM-001`, fonction table renvoyant zéro ligne pour une commande inconnue. Les fonctions sont des objets durables, mais ne réalisent aucun `UPDATE` métier.

## Chapitre 26 — Erreurs et transactions

| Script | Quand l'ouvrir | Effet |
|---|---|---|
| `58 - Preparation soldes essais erreurs.sql` | Avant les ateliers 4 à 7 | Crée deux comptes fictifs `Ex26_` sans effacer les anciens états |
| `59 - TRY CATCH XACT STATE et rollback.sql` | Ateliers sur `ROLLBACK` et `CHECK` | Modifie temporairement les comptes puis annule les transactions |
| `60 - Fil rouge commande atomique robuste.sql` | Jalon 18 | Crée une procédure protégée, teste automatiquement uniquement un cas d'échec |

**Vérifications clés :** les soldes sont égaux avant et après les essais. L'appel invalide sur `COM-FR18-ERR` doit échouer **sans laisser de commande**. Une création réussie nécessite un **appel volontaire** avec un numéro inédit préfixé `COM-FR18-` ; elle a un effet durable. Ne la lance pas simplement pour voir.

## Chapitre 27 — Triggers DML

| Script | Quand l'ouvrir | Effet |
|---|---|---|
| `61 - Preparation tables audit triggers.sql` | Avant les exercices | Crée deux tables isolées `Ex27_Stock` et `Ex27_StockJournal` |
| `62 - Trigger stock multi lignes et rollback.sql` | Après la théorie | Installe un trigger sur `Ex27_Stock` et annule les changements de démonstration |
| `63 - Fil rouge audit transitions de statut.sql` | Jalon 19 | Crée deux tables fictives de statuts et un trigger d'audit isolé |

**Vérifications clés :** un `UPDATE` portant sur deux lignes écrit deux événements **dans** la transaction ; après `ROLLBACK`, ni les lignes modifiées ni les événements ne subsistent. Les triggers ne sont **pas** placés sur les tables commerciales historiques.

## Chapitre 28 — SQL dynamique

| Script | Quand l'ouvrir | Effet |
|---|---|---|
| `64 - sp executesql et catalogue parametre.sql` | Chapitre 28 | Crée une procédure de lecture avec tri contrôlé |
| `65 - Fil rouge recherche de catalogue sure.sql` | Jalon 20 | Publie une procédure de catalogue filtré, en lecture seule |
| `66 - Tests negatifs du SQL dynamique.sql` | Recette de sécurité | Vérifie le rejet des colonnes/sens/seuils invalides |
| `67 - Projet recherche commerciale securisee.sql` | Projet facultatif 09 | Publie une recherche par préfixe littéral et paramètres typés |

**Vérifications clés :** prix et préfixe sont des valeurs passées séparément ; colonnes et directions de tri sont validées **avant** d'être intégrées au texte dynamique. Les appels de ces scripts ne modifient aucun produit.

## Limite des contrôles

Les scripts ont été relus et contrôlés statiquement. **Ils ne sont pas certifiés exécutés sur un moteur SQL Server 2025** dans cette livraison. Avant un usage en classe, fais une recette sur une base jetable, avec le script concerné et la sortie SSMS réelle.

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]]
