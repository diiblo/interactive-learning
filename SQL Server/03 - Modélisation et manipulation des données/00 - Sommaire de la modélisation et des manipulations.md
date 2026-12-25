---
title: "Sommaire — Modélisation et manipulation SQL Server"
type: sommaire
parcours: sql-server-lbd
partie: 3
tags: [sql-server, modelisation, ddl, dml, sommaire]
---

# Partie 3 — Modélisation et manipulation des données

**Partie 3 complète : chapitres 16 à 21.** La suite est la [[00 - Sommaire de la programmation T-SQL|partie 4 — programmation T-SQL, chapitres 22 à 24 disponibles]]. Le cours reste **cumulatif** : les 15 chapitres des deux premières parties sont présents dans la même archive. Ici, tu passes de l'analyse d'une base existante à la conception d'un modèle, ses écritures contrôlées, ses migrations et ses transactions.

**Prérequis :** [[00 - Sommaire des fondamentaux|partie 1]], [[00 - Sommaire des relations et analyses|partie 2]] et [[Étape 08 - Classer les clients et suivre les commandes|jalon 08]]. Aucun exercice ne doit supposer la maîtrise des variables ou procédures du futur chapitre 22 et suivants ; les patrons `IF` et `TRY...CATCH` de sécurité sont fournis lorsqu'ils sont nécessaires.

## Ordre pédagogique et projets débloqués

| Ordre | Note | Compétences | Ateliers |
|---|---|---|---:|
| 16 | [[Chapitre 16 - Concevoir un modèle relationnel]] | Entités, clés, cardinalités, normalisation, types | 7 |
| 17 | [[Chapitre 17 - Créer une base des tables et des contraintes]] | `CREATE DATABASE`, `CREATE TABLE`, PK, FK, `UNIQUE`, `CHECK` | 8 |
| **Jalon 09** | [[Étape 09 - Construire le schema de gestion commerciale]] | Créer et auditer le schéma de la boutique | — |
| 18 | [[Chapitre 18 - Insérer des données de manière fiable]] | `INSERT`, valeurs par défaut, `INSERT SELECT`, intégrité | 9 |
| **Jalon 10** | [[Étape 10 - Charger un jeu de commandes controle]] | Charger les données et contrôler les montants historiques | — |
| 19 | [[Chapitre 19 - Modifier et supprimer des données sans accident]] | `UPDATE`, `DELETE`, `OUTPUT`, contrôle de portée | 8 |
| **Jalon 11** | [[Étape 11 - Corriger et annuler une commande de test]] | Annuler une commande sans effacer les commandes historiques | — |
| 20 | [[Chapitre 20 - Faire évoluer le schéma et créer des vues]] | `ALTER TABLE`, `DEFAULT`, `WITH CHECK`, `CREATE VIEW` | 8 |
| **Jalon 12** | [[Étape 12 - Ajouter des controles et une vue commerciale]] | Migrer une table métier et publier une vue de synthèse | — |
| 21 | [[Chapitre 21 - Sécuriser les opérations avec les transactions]] | `BEGIN TRAN`, `COMMIT`, `ROLLBACK`, états transactionnels | 8 |
| **Jalon 13** | [[Étape 13 - Enregistrer une commande atomiquement]] | Écrire en une transaction en-tête et lignes d'une commande | — |

**Projets facultatifs :** [[Projet 06 - Concevoir un service d abonnements|06 — Service d'abonnements]] après le chapitre 18, puis [[Projet 07 - Gerer un panier transactionnel|07 — Panier transactionnel]] après le chapitre 21. Leur suivi reste séparé de la progression obligatoire.

## Environnement et sécurité

| Base | Utilisation | Règle |
|---|---|---|
| `AdventureWorks2025` | Analyse et référence des parties 1 et 2 | **Jamais de DDL/DML sur cette base** |
| `LBD_GestionCommerciale` | Travaux de création et d'écriture dans la partie 3 | Exécuter uniquement sur une instance de laboratoire autorisée |

Le script `37` efface et recharge **seulement** les tables `Ex19_*` pour repartir d'un jeu déterministe ; le script `40` efface et recharge **seulement** `Ex20_Article`. Le jalon 12 modifie **durablement** `dbo.Produit` par une migration limitée ; les jalons 11 et 13 ajoutent des commandes de test à numéro reconnaissable. Aucun de ces scripts ne cible AdventureWorks2025.

## Laboratoires SQL : ordre de pratique

| Script | Après | Activité et précaution |
|---|---:|---|
| `31 - Preparation base de laboratoire.sql` | 17 | Créer le laboratoire si absent, vérifier la base active |
| `32 - Tables et contraintes du laboratoire.sql` | 17 | Créer les 4 tables et les relations |
| `34 - Fil rouge schema commercial.sql` | 17 | Contrôler le schéma, lecture seule |
| `33 - Donnees de demonstration du laboratoire.sql` | 18 | Charger les parents, commandes et lignes |
| `35 - Fil rouge chargement commandes.sql` | 18 | Vérifier les montants initiaux |
| `36 - Projet facultatif mini abonnement.sql` | 18 (facultatif) | Tables d'abonnement indépendantes |
| `37 - Bac a sable UPDATE DELETE.sql` | 19 | **Réinitialise Ex19_* uniquement**, quatre produits et une réservation |
| `38 - Corriger et supprimer sur le bac Ex19.sql` | 19 | Démontrer mise à jour, `OUTPUT`, désactivation et suppression ciblée |
| `39 - Fil rouge commande de test corrigee.sql` | Jalon 11 | Annuler `COM-FR11-001` et retirer sa ligne test |
| `40 - Essais ALTER TABLE sur Ex20.sql` | 20 | **Réinitialise Ex20_Article**, puis applique une migration |
| `41 - Vue active et introspection.sql` | 20 | Inspecter le schéma et installer une vue de produits |
| `42 - Fil rouge seuil et vue commerciale.sql` | Jalon 12 | Modifier durablement `dbo.Produit`, publier `v_CommandesSynthese` |
| `43 - ROLLBACK et erreur atomique.sql` | 21 | Annulations sur Ex19, erreur FK volontairement interceptée |
| `44 - Fil rouge commande transactionnelle.sql` | Jalon 13 | Enregistrer atomiquement `COM-FR13-001 = 78,90` |
| `45 - Projet facultatif panier transactionnel.sql` | 21 (facultatif) | Enregistrer `COM-P07-001 = 188,00` |

> [!tip] Trois règles de validation
> **1.** Vérifier la base active et les lignes visées **avant** toute écriture.
>
> **2.** Contrôler la sortie **après**, sans confondre succès d'une instruction et succès métier.
>
> **3.** Conserver `COM-001` et `COM-002` comme références historiques du jeu initial ; les nouvelles commandes utilisent leurs propres numéros.

## Vérifier que tu sais expliquer

1. Pourquoi le prix d'une ligne de commande ne dépend-il pas nécessairement du prix catalogue actuel ?
2. Pourquoi `DELETE` d'un produit parent peut-il être bloqué par une clé étrangère ?
3. Pourquoi faut-il distinguer désactivation logique et suppression physique ?
4. Pourquoi `WITH CHECK` importe-t-il lorsqu'on installe une contrainte sur une table déjà remplie ?
5. Pourquoi une vue de synthèse utilise-t-elle `LEFT JOIN` et `COUNT(l.ProduitID)` ?
6. Pourquoi plusieurs `INSERT` successifs ne sont-ils pas automatiquement une transaction unique ?
7. Que deviennent les écritures d'une transaction après `ROLLBACK` ? Après `COMMIT` ?
8. Pourquoi le bloc `TRY...CATCH` complet est-il **fourni** dans cette partie avant l'approfondissement de la partie 4 ?

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]] · [[00 - Sommaire des relations et analyses|Partie 2]] · [[Chapitre 16 - Concevoir un modèle relationnel|Commencer la partie 3]] · [[00 - Sommaire de la programmation T-SQL|Partie suivante]]
