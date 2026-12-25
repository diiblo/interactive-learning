---
title: "Sommaire — Relations et analyse de données SQL Server"
type: sommaire
parcours: sql-server-lbd
partie: 2
tags: [sql-server, adventureworks2025, relations, sommaire]
---

# Partie 2 — Relations et analyse de données

**Partie 2 complète, chapitres 09 à 15.** La suite se trouve dans la [[00 - Sommaire de la modélisation et des manipulations|partie 3 (chapitres 16 à 21)]]. Pour commencer ici, il faut avoir suivi les [[00 - Sommaire des fondamentaux|huit premiers chapitres]] et validé l'[[Étape 03 - Construire les indicateurs du catalogue|étape 03]] du fil rouge.

La base utilisée reste **`AdventureWorks2025` OLTP**, en lecture seule. Les premières analyses consultent le catalogue ; le chapitre 09 introduit les lignes de commande et le chapitre 11 les recherches de présence ou d'absence de commandes.

## Ordre pédagogique

| Étape | Leçon / activité | Notions et production | Ateliers |
|---|---|---|---:|
| 09 | [[Chapitre 09 - Comprendre les relations et joindre plusieurs tables]] | Clés, cardinalités, `INNER JOIN`, jointures sur trois tables et multiplication des lignes | 7 |
| 10 | [[Chapitre 10 - Conserver les lignes sans correspondance]] | `LEFT`, `RIGHT`, `FULL`, pièges de `ON` et `WHERE`, `COUNT(colonne)` | 7 |
| **Jalon 04** | [[Étape 04 - Construire une cartographie des categories et produits]] | Cartographie produit → sous-catégorie → catégorie ; non-classés et effectifs | — |
| 11 | [[Chapitre 11 - Interroger avec des sous-requêtes]] | Sous-requêtes scalaires, `IN (SELECT ...)`, `EXISTS`, `NOT EXISTS`, corrélation et `NULL` | 8 |
| **Jalon 05** | [[Étape 05 - Auditer les produits commandes et non commandes]] | Audit des produits présents ou non dans les détails de commande | — |
| 12 | [[Chapitre 12 - Combiner les résultats avec UNION INTERSECT et EXCEPT]] | Réunion, différences, intersections et doublons | 8 |
| 13 | [[Chapitre 13 - Classer les données avec CASE]] | Expressions `CASE`, classes, `NULL`, agrégations conditionnelles | 8 |
| **Jalon 06** | [[Étape 06 - Comparer les populations commerciales]] | Comparer les commandes par critères et les classer | — |
| 14 | [[Chapitre 14 - Structurer les requêtes avec les CTE]] | CTE simples, chaînées et récursives bornées | 8 |
| **Jalon 07** | [[Étape 07 - Construire un rapport commercial en plusieurs étapes]] | Rapports de commandes avec agrégation et classification | — |
| 15 | [[Chapitre 15 - Analyser avec les fonctions de fenêtre]] | `OVER`, `PARTITION BY`, `ROW_NUMBER`, `RANK`, cumuls, `LAG`, `LEAD` | 9 |
| **Jalon 08** | [[Étape 08 - Classer les clients et suivre les commandes]] | Palmarès clients et chronologie des commandes | — |

[[Projet 03 - Auditer les relations entre catalogue et commandes|Projet facultatif 03 — Audit des relations et des commandes]] : accessible après le chapitre 11. [[Projet 04 - Construire une revue commerciale reproductible|Projet facultatif 04 — Revue commerciale reproductible]] : après le chapitre 14. [[Projet 05 - Construire un palmarès client et produit|Projet facultatif 05 — Palmarès clients et produits]] : après le chapitre 15. **Ces projets restent hors pourcentage obligatoire.**

## Laboratoires SQL et niveaux requis

Les scripts du dossier `09 - Ressources et laboratoires/SQL/` reprennent les corrections pour que tu puisses les exécuter dans SSMS et modifier des requêtes sans recopier tout le cours.

| Fichier | Après | Usage |
|---|---:|---|
| `16 - Relations et INNER JOIN.sql` | 09 | Corrigés des sept ateliers sur les correspondances |
| `17 - OUTER JOIN et lignes absentes.sql` | 10 | Corrigés des sept ateliers sur les jointures externes |
| `18 - Sous requetes EXISTS.sql` | 11 | Corrigés des huit ateliers sur les sous-requêtes |
| `19 - Fil rouge cartographie categories.sql` | 10 | Solution du jalon 04 |
| `20 - Fil rouge audit commandes.sql` | 11 | Solution du jalon 05 |
| `21 - Projet facultatif audit relations.sql` | 11 | Exemple de rendu du projet facultatif |
| `22 - Ensembles UNION INTERSECT EXCEPT.sql` | 12 | `UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT` et contrôles |
| `23 - CASE et agrégations conditionnelles.sql` | 13 | Segments de prix, canaux, compteurs conditionnels |
| `24 - CTE et récursion.sql` | 14 | CTE simples, enchaînées, récursion contrôlée |
| `25 - Fil rouge populations commerciales.sql` | 13 | Solution du jalon 06 |
| `26 - Fil rouge rapport CTE.sql` | 14 | Solution du jalon 07 |
| `27 - Projet facultatif revue commerciale.sql` | 14 | Solution du projet facultatif 04 |
| `28 - Fonctions de fenêtre.sql` | 15 | Corrigés des neuf ateliers de fenêtrage |
| `29 - Fil rouge classement et chronologie.sql` | 15 | Solution du jalon 08 |
| `30 - Projet facultatif palmares.sql` | 15 | Solution du projet facultatif 05 |

**Sécurité :** tous les scripts sont en lecture seule et ne créent pas d'objets. Exécute-les uniquement dans la base OLTP `AdventureWorks2025`, pas dans `AdventureWorksDW2025` ni une édition LT.

## Contrôle des apprentissages

À chaque atelier : écris d'abord ta requête, vérifie les **colonnes et les relations** dans les tables, exécute-la, puis compare au corrigé replié. Les décomptes exacts ne sont pas annoncés à l'avance : leur valeur provient de **ton installation** d'AdventureWorks2025.

**Six questions à savoir expliquer avant la suite :**

1. Pourquoi un `INNER JOIN` de deux tables ne conserve-t-il pas forcément toutes les lignes de la première ?
2. Pourquoi un filtre sur la table droite dans `WHERE` peut-il annuler la conservation des lignes d'un `LEFT JOIN` ?
3. Pourquoi `EXISTS` permet-il de chercher une correspondance sans multiplier les lignes de la table principale ?
4. Quand choisit-on `UNION ALL` plutôt que `UNION` et pourquoi ?
5. Pourquoi le premier `WHEN` vrai d'un `CASE` est-il décisif ?
6. Pourquoi une CTE ne peut-elle pas être relue dans une seconde instruction indépendante ?
7. Pourquoi une fonction de fenêtre n'élimine-t-elle pas les lignes comme `GROUP BY` ?
8. Pourquoi `RANK` et `DENSE_RANK` donnent-ils des résultats différents en cas d'égalité ?
9. Pourquoi un cumul doit-il définir un cadre `ROWS` et un ordre stable ?

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]] · [[00 - Sommaire des fondamentaux|Revoir les fondamentaux]] · [[Chapitre 09 - Comprendre les relations et joindre plusieurs tables|Commencer le chapitre 09]] · [[Chapitre 15 - Analyser avec les fonctions de fenêtre|Dernier chapitre de la partie]] · [[Chapitre 16 - Concevoir un modèle relationnel|→ Chapitre 16]] · [[Chapitre 16 - Concevoir un modèle relationnel|→ Chapitre 16]] · [[Chapitre 16 - Concevoir un modèle relationnel|→ Chapitre 16]]
