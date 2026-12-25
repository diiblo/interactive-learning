---
title: "Projet 07 — Gérer un panier transactionnel"
type: projet
parcours: sql-server-lbd
partie: 3
ordre: 7
prerequis: 21
obligatoire: false
tags: [sql-server, projet, optionnel, panier, transactions]
---

# Projet 07 — Gérer un panier transactionnel

> [!info] Projet facultatif
> [[Chapitre 21 - Sécuriser les opérations avec les transactions|Prérequis 21]] · [[Étape 13 - Enregistrer une commande atomiquement|Jalon 13]] · [[01 - Tableau de bord|Progression]]

**Mission :** créer un second panier reproductible, différent du fil rouge, avec un client, deux produits et un contrôle de montant avant validation. L'objectif est de transférer tes acquis vers une nouvelle situation, et non de recopier les mêmes numéros de commande.

**Périmètre :** base `LBD_GestionCommerciale` uniquement, aucun changement à AdventureWorks2025, aucune procédure stockée à écrire. Le script `45 - Projet facultatif panier transactionnel.sql` contient une solution exécutable complète, à consulter après ton essai.

## Le contrat de livraison

Le panier porte le numéro métier `COM-P07-001` et appartient à `ada.martin@example.test`, à la date du 20 février 2026. Il contient **deux souris `SOUR-002` à 19,50 chacune** et **un écran `ECR-003` à 149,00**. Le total historique est donc **188,00**, avec trois unités réparties sur deux références.

Livrer `Projet07_Commande.sql` et `Projet07_Tests.md`. Les noms sont libres, mais la commande doit rester reconnaissable par sa référence métier.

## Travail demandé

1. **Lire avant d'écrire.** Vérifie les trois références métier de la cliente et des produits dans `dbo.Client` et `dbo.Produit`. Explique pourquoi le prix catalogue actuel ne doit pas remplacer silencieusement le prix retenu pour la commande.
2. **Préparer les données.** Exprime en SQL la création d'un en-tête `Confirmee` et de deux lignes de commande sans inventer d'identifiants `IDENTITY`.
3. **Rendre le chargement répétable.** Un second lancement sur une base conforme ne doit pas créer de doublons. `NOT EXISTS` et les contraintes `UNIQUE` sont déjà connus des chapitres 11 et 18.
4. **Protéger la séquence.** Les écritures doivent appartenir à une même transaction. Utilise la trame `TRY...CATCH` fournie dans le cours comme protection avancée, sans avoir à la réinventer entièrement.
5. **Vérifier l'ensemble.** Refuse de valider si le numéro métier pointe vers un autre client, si une référence produit est absente, si deux lignes ne sont pas présentes, si le total est différent de 188,00 ou si la quantité totale n'est pas trois.
6. **Réaliser la recette.** Présente le résultat avant/après une seconde exécution. Documente la différence entre le total calculé dans les lignes et le tarif actuel du produit.

## Tests d'acceptation

| Test | Résultat attendu |
|---|---|
| Client | Ada, liée par e-mail, jamais par ID supposé |
| Numéro métier | `COM-P07-001` présent une seule fois |
| Références | 2 lignes : souris et écran |
| Unités | 3 |
| Total historique | 188,00 |
| Relance | Toujours une seule commande, deux lignes, même montant |
| Non-régression | `COM-001` et `COM-002` non modifiées |

> [!tip]- Indices progressifs
> **1.** `INSERT ... SELECT` permet de résoudre les trois clés métier à partir des tables parentes.
>
> **2.** La vérification de la recette doit se faire **avant** la validation de la transaction.
>
> **3.** Agrège par `NumeroCommande`, puis vérifie `COUNT(*)`, `SUM(Quantite)` et `SUM(Quantite * PrixUnitaire)`.
>
> **4.** Le script `45` fournit les gardes et le patron de gestion des erreurs. Étudie les contrôles, pas seulement l'absence de message SQL.

> [!success]- Corrigé de vérification expliqué
> ```sql
> USE [LBD_GestionCommerciale];
> SELECT co.NumeroCommande, COUNT(*) AS NbReferences,
>        SUM(l.Quantite) AS Unites,
>        SUM(l.Quantite * l.PrixUnitaire) AS TotalHistorique
> FROM dbo.Commande AS co
> INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> WHERE co.NumeroCommande = N'COM-P07-001'
> GROUP BY co.NumeroCommande;
> ```
>
> Le corrigé complet de **création atomique** est le script `45`. Cette requête de recette doit renvoyer deux références, trois unités et 188,00 ; si la commande n'a pas été insérée, elle ne retourne aucune ligne. La stabilité au second passage est contrôlée en relançant le script complet, puis cette même requête.

**Bonus hors évaluation :** expliquer en trois phrases les situations qui exigeraient une stratégie de concurrence plus élaborée, par exemple deux employés créant simultanément le même numéro métier. Les contraintes empêchent les doublons mais les gardes `NOT EXISTS` ne constituent pas à elles seules un verrou global.

- [ ] **Projet facultatif 07 validé** : panier cohérent, transaction robuste, recette 188,00, relance stable et rapport de tests. #suivi-sql-server-lbd

[[Chapitre 21 - Sécuriser les opérations avec les transactions|Prérequis]] · [[Étape 13 - Enregistrer une commande atomiquement|Jalon 13]] · [[01 - Tableau de bord|Progression]]
