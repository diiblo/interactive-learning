---
title: "Sommaire — Programmation T-SQL"
type: sommaire
parcours: sql-server-lbd
partie: 4
tags: [sql-server, t-sql, variables, procedures, fonctions, triggers, sommaire]
---

# Partie 4 — Programmation T-SQL

**Terminée : chapitres 22 à 28.** Les chapitres 01 à 21 restent accessibles depuis les sommaires des trois premières parties. Pour les exercices d'écriture et les créations d'objets, travaille dans `LBD_GestionCommerciale`, **jamais dans AdventureWorks2025**.

**Prérequis :** [[00 - Sommaire des fondamentaux|Fondamentaux 01–08]], [[00 - Sommaire des relations et analyses|Relations et analyses 09–15]], [[00 - Sommaire de la modélisation et des manipulations|Modélisation et manipulation 16–21]]. Prépare le laboratoire par les scripts `31`, `32`, `33` avant cette partie.

## Programme progressif et déblocage des jalons

| Ordre | Cours ou projet | Compétence principale | Ateliers |
|---|---|---|---:|
| 22 | [[Chapitre 22 - Déclarer et utiliser des variables T-SQL]] | `DECLARE`, `SET`, portée, `GO` | 8 |
| Jalon 14 | [[Étape 14 - Parametrer les rapports commerciaux]] | Paramétrer les rapports de commandes | — |
| 23 | [[Chapitre 23 - Contrôler les traitements avec IF et WHILE]] | `IF`, `ELSE`, `WHILE` | 8 |
| Jalon 15 | [[Étape 15 - Valider le statut d une commande]] | Contrôle d'existence et de statut | — |
| 24 | [[Chapitre 24 - Créer et exécuter des procédures stockées]] | `EXEC`, paramètres, `OUTPUT`, `RETURN` | 8 |
| Jalon 16 | [[Étape 16 - Exposer un rapport de commande reutilisable]] | Procédure commerciale de consultation | — |
| **25** | [[Chapitre 25 - Écrire des fonctions scalaires et tabulaires]] | UDF scalaire, TVF inline et multi-instructions | **8** |
| Jalon 17 | [[Étape 17 - Réutiliser les calculs de commandes]] | Fonctions de lignes et totaux historiques | — |
| **26** | [[Chapitre 26 - Gérer les erreurs et fiabiliser les transactions]] | `TRY...CATCH`, `THROW`, `XACT_STATE()` | **8** |
| Jalon 18 | [[Étape 18 - Fiabiliser une création de commande]] | Écriture atomique d'une commande de test | — |
| **27** | [[Chapitre 27 - Comprendre et tester les triggers DML]] | `inserted`, `deleted`, triggers multi-lignes | **8** |
| Jalon 19 | [[Étape 19 - Journaliser les transitions de statut]] | Audit de statuts sur table isolée | — |
| **28** | [[Chapitre 28 - Construire du SQL dynamique sécurisé]] | `sp_executesql`, `QUOTENAME`, liste blanche | **8** |
| Jalon 20 | [[Étape 20 - Publier une recherche de catalogue sécurisée]] | Recherche paramétrée à tri contrôlé | — |

## Consolidations facultatives

- [[Projet 08 - Publier un rapport commercial parametre|Projet 08 — Publier un rapport par période]], disponible après le chapitre 24.
- [[Projet 09 - Construire une recherche commerciale securisee|Projet 09 — Recherche commerciale sécurisée]], disponible après le chapitre 28.

Ces deux projets **ne comptent pas** dans le pourcentage obligatoire.

## Laboratoires de la partie 4

[[Laboratoires avancés - Fonctions erreurs triggers et SQL dynamique|Guide des scripts 55–67, avec ordre d’exécution et risques]]


| Scripts | Domaine | Effet sur les données |
|---|---|---|
| 46–51 | Variables, `IF`, `WHILE` | Lectures et variables uniquement |
| 52–54 | Procédures et projet 08 | Création/remplacement de procédures seulement |
| **55–57** | Fonctions et jalon 17 | Création/remplacement de fonctions, lecture seule |
| **58–60** | Gestion des erreurs et jalon 18 | Tables `Ex26_`, essais annulés et procédure d'écriture réservée aux commandes `COM-FR18-` |
| **61–63** | Triggers et jalon 19 | Tables `Ex27_`, triggers limités au bac à sable, tests annulés |
| **64–67** | SQL dynamique, jalon 20, projet 09 | Procédures de lecture uniquement, aucun DML métier |

**Ordre conseillé :** scripts 55–57 après le chapitre 25 ; 58–60 après le 26 ; 61–63 après le 27 ; 64–67 après le 28. Le script 60 n'effectue automatiquement **qu'un test d'échec** ; une commande valide de test nécessite un appel volontaire.

## Pièges à connaître

1. **Fonctions vs procédures :** une UDF renvoie une valeur ou une table dans la requête ; elle ne remplace pas une procédure transactionnelle.
2. **Gestion d'erreur :** `@@TRANCOUNT` ne dit pas si la transaction est validable ; regarde `XACT_STATE()`.
3. **Trigger DML :** `inserted` et `deleted` peuvent contenir plusieurs lignes pour une instruction.
4. **SQL dynamique :** les **valeurs** se transmettent à `sp_executesql`; les **identifiants** doivent être autorisés par une liste blanche avant `QUOTENAME`.

## Pour la suite

Les chapitres **29 à 32** appartiendront à la partie 5 — Pratiques professionnelles (tables temporaires, index et plans d'exécution, sécurité, opérations et échanges). Ils ne sont **pas** inclus dans la V11.

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 22 - Déclarer et utiliser des variables T-SQL|Commencer la partie 4]]
