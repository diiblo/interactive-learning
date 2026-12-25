---
title: "Sommaire — Pratiques professionnelles SQL Server"
type: sommaire
parcours: sql-server-lbd
partie: 5
ordre: 5
obligatoire: false
tags: [sql-server, sommaire, professionnel]
---

# Sommaire — Pratiques professionnelles SQL Server

Cette partie achève le parcours SQL Server. Elle s'appuie sur les quatre premières parties : requêtes, analyses, modélisation et T-SQL. Ici, nous passons des requêtes qui fonctionnent à une **livraison testable, sécurisée et documentée**.

> [!warning] Protéger les environnements
> Les nouveaux laboratoires utilisent **`LBD_GestionCommerciale` uniquement**. Les scripts de sécurité créent des **utilisateurs sans login**, pas de vrais comptes. Les sauvegardes, restaurations et planifications sont des scénarios documentés, **pas des actions automatiques**.

## Sommaire pédagogique

| Chapitre | Leçon | Activité à débloquer | Ateliers |
|---|---|---|---:|
| 29 | [[Chapitre 29 - Travailler avec des tables temporaires et des variables table|Tables temporaires, variables table, portée et matérialisation]] | [[Étape 21 - Consolider un rapport de commandes en plusieurs phases|Jalon 21]] | **8** |
| 30 | [[Chapitre 30 - Mesurer et optimiser les requêtes|Mesures, index, plans et Query Store]] | [[Étape 22 - Mesurer les recherches du catalogue|Jalon 22]] | **8** |
| 31 | [[Chapitre 31 - Protéger les données par les rôles et permissions|Rôles, permissions, GRANT, DENY, REVOKE]] | [[Étape 23 - Publier un accès de lecture minimale|Jalon 23]] | **8** |
| 32 | [[Chapitre 32 - Importer exporter sauvegarder et surveiller|Import/export, staging, sauvegarde et exploitation]] | [[Étape 24 - Préparer une livraison et contrôler un import|Jalon 24]] | **8** |

## Consolidations facultatives

- [[Projet 10 - Tableau de bord en plusieurs étapes|Projet 10 — Tableau de bord avec table temporaire (après 29)]]
- [[Projet 11 - Diagnostic de performance documenté|Projet 11 — Diagnostic de performance documenté (après 30)]]
- [[Projet 12 - Recette des droits de consultation|Projet 12 — Recette des permissions de lecture (après 31)]]

Les projets facultatifs ne font pas partie du pourcentage de progression obligatoire.

## Projet final — obligatoire

[[Projet final - Livrer une solution SQL Server professionnelle|Livrer une solution SQL Server professionnelle]] est le point de convergence des 32 chapitres et 24 jalons. Il commence **après le chapitre 32 et le jalon 24**. Il comprend une application T-SQL de reporting, le contrôle d'import, une fiche de permissions, des mesures de performance et un plan de recette/exploitation.

## Laboratoires et dépendances

| Scripts | Chapitre / usage | Modifications possibles |
|---|---|---|
| 68–71 | Temporaire, jalon 21 et projet 10 | Tables temporaires seulement |
| 72–75 | Performance, jalon 22 et projet 11 | Table de test `Ex30_` + index dédié |
| 76–79 | Sécurité, jalon 23 et projet 12 | Utilisateurs sans login, rôles et vue de test |
| 80–82 | Import et jalon 24 | Staging et produit valide de test ; vue diagnostic |
| 83 | Projet final | Vue et procédure de lecture du laboratoire |

[[Laboratoires professionnels - Temporaire performance droits et exploitation|Guide détaillé des scripts 68 à 83]] · [[Sources et documentation SQL Server|Sources Microsoft]]

### Pièges techniques à anticiper

1. Une `#temp` vit dans une connexion tandis qu'une variable table est limitée au lot où elle est déclarée.
2. Un `Index Seek` n'est pas garanti : le plan dépend de la distribution, des statistiques et du moteur.
3. `REVOKE` n'est pas un refus explicite ; il supprime un droit ou un refus explicite existant.
4. Un CSV exporté **n'est pas** une sauvegarde de base SQL Server.
5. Une restauration testée est une preuve différente de l'existence d'un fichier `.bak`.

[[Chapitre 29 - Travailler avec des tables temporaires et des variables table|Commencer la partie 5]] · [[01 - Tableau de bord|Progression]] · [[00 - Accueil|Accueil]]
