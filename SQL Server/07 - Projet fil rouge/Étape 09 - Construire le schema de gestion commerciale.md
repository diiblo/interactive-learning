---
title: "Étape 09 — Construire le schéma de gestion commerciale"
type: jalon
parcours: sql-server-lbd
partie: 3
ordre: 9
prerequis: 17
obligatoire: true
tags: [sql-server, fil-rouge, ddl, modelisation]
---

# Étape 09 — Construire le schéma de gestion commerciale

> [!info] Navigation
> [[Chapitre 17 - Créer une base des tables et des contraintes|Prérequis : chapitre 17]] · [[Étape 08 - Classer les clients et suivre les commandes|Jalon précédent]] · [[Chapitre 18 - Insérer des données de manière fiable|Chapitre suivant]] · [[01 - Tableau de bord|Progression]]

**Contexte :** les huit premiers jalons ont permis d'explorer et analyser AdventureWorks2025. Nous abordons une nouvelle phase : **créer notre propre petit système de gestion**, sans jamais modifier la base de référence Microsoft.

**Quand commencer :** après le chapitre 17, après avoir justifié le modèle au chapitre 16. Le laboratoire `LBD_GestionCommerciale` doit être réservé à tes essais : ne crée pas de base sur un serveur partagé sans autorisation.

**Livrables :** `Jalon09_Modele.md` (schéma logique, cardinalités, décisions), `Jalon09_Installation.sql` (copie/commentaires du script de création) et `Jalon09_Recette.md` (résultats de vérification). Les fichiers `31 - Preparation base de laboratoire.sql`, `32 - Tables et contraintes du laboratoire.sql` et `34 - Fil rouge schema commercial.sql` fournissent le point de départ et le corrigé de recette.

## Missions, dans l'ordre

1. **Défendre le modèle.** Écris quatre définitions de tables : `Client`, `Produit`, `Commande`, `LigneCommande`. Pour chaque table, indique la PK, les clés métier et les relations. Justifie pourquoi `PrixUnitaire` se trouve sur la ligne de commande et non seulement sur le produit.
2. **Créer la base dédiée.** À partir du script `31`, créer uniquement `LBD_GestionCommerciale`, puis contrôler `DB_NAME()`. Noter si la base existait déjà. Ne pas supprimer une base préexistante pour relancer l'exercice.
3. **Construire les quatre tables.** Exécuter le script `32` ; expliquer l'ordre parent → enfant, nommer les trois clés étrangères et relever les contraintes empêchant les quantités négatives, les prix négatifs et les statuts inconnus.
4. **Effectuer la recette du schéma.** Vérifier quatre tables métier et trois liens FK, puis au moins trois contraintes `CHECK`. Documenter la limite du contrôle : l'existence d'une table seule ne garantit pas toutes ses colonnes.

## Critères d'acceptation

- Quatre tables métier identifiées et structurées, sans redondance arbitraire des e-mails ou des noms de produit dans les commandes.
- Une base d'exercice distincte ; aucun `CREATE`, `INSERT` ou `ALTER` sur `AdventureWorks2025`.
- Trois liens FK : `Commande → Client`, `LigneCommande → Commande` et `LigneCommande → Produit`.
- `Commande.NumeroCommande` et `Produit.Reference` sont uniques indépendamment des PK numériques.
- `LigneCommande` interdit de doubler un même produit dans une commande ; la quantité doit être strictement positive.

> [!tip]- Indices progressifs
> **1.** Relis le tableau de conception du chapitre 16 et explique la PK composée.
>
> **2.** Exécute le script `31` isolément ; regarde `SELECT DB_NAME()` avant de lancer le script `32`.
>
> **3.** La FK de `Commande` dépend de `Client` ; celles de `LigneCommande` dépendent de `Commande` et `Produit`.
>
> **4.** Les catalogues `sys.tables`, `sys.foreign_keys` et `sys.check_constraints` permettent une recette sans écrire de données.

> [!success]- Corrigé de recette expliqué
> ```sql
> USE [LBD_GestionCommerciale];
>
> SELECT name AS TablePresente
> FROM sys.tables
> WHERE name IN (N'Client', N'Produit', N'Commande', N'LigneCommande')
> ORDER BY name;
>
> SELECT fk.name AS NomFK,
>        OBJECT_NAME(fk.parent_object_id) AS Enfant,
>        OBJECT_NAME(fk.referenced_object_id) AS Parent
> FROM sys.foreign_keys AS fk
> WHERE OBJECT_NAME(fk.parent_object_id) IN (N'Commande', N'LigneCommande')
> ORDER BY Enfant, NomFK;
>
> SELECT name, OBJECT_NAME(parent_object_id) AS SurTable, definition
> FROM sys.check_constraints
> WHERE OBJECT_NAME(parent_object_id) IN
>       (N'Produit', N'Commande', N'LigneCommande')
> ORDER BY SurTable, name;
> ```
>
> La première requête valide la présence des **quatre tables** ; la deuxième doit présenter **trois FKs**. La troisième expose les règles métier sur les prix, les quantités et le statut. **Ne confonds pas** quantité de contraintes et conformité globale du schéma : une base avec des objets homonymes mais des colonnes incorrectes demanderait un audit plus poussé.

## Compte rendu attendu

Écris un court texte expliquant pourquoi notre laboratoire ne clone pas AdventureWorks. Inclue un schéma relationnel annoté, les résultats des trois requêtes de contrôle, puis cite une limite volontaire du modèle (par exemple une commande brouillon peut avoir zéro ligne, ou un même produit ne peut apparaître qu'une fois dans une commande).

- [ ] **Étape 09 validée** : modèle justifié, schéma créé exclusivement dans la base dédiée, trois contrôles documentés. #suivi-sql-server-lbd

[[Chapitre 17 - Créer une base des tables et des contraintes|← Chapitre 17]] · [[Chapitre 18 - Insérer des données de manière fiable|→ Chapitre 18]] · [[01 - Tableau de bord|Progression]]
