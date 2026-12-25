---
title: "Projet 09 — Construire une recherche commerciale sécurisée"
type: projet
parcours: sql-server-lbd
partie: 4
ordre: 9
prerequis: 28
obligatoire: false
tags: [sql-server, projet, optionnel, sql-dynamique, securite]
---

# Projet 09 — Construire une recherche commerciale sécurisée

> [!info] Consolidation facultative
> [[Chapitre 28 - Construire du SQL dynamique sécurisé|Prérequis 28]] · [[Étape 20 - Publier une recherche de catalogue sécurisée|Jalon 20]] · [[01 - Tableau de bord|Progression]]

**Mission :** livrer à un responsable commercial une recherche paramétrable des produits. L'utilisateur doit choisir un **préfixe de référence**, un prix minimum et le tri, sans écrire ni modifier lui-même du SQL. Le projet est volontairement limité au **laboratoire** : AdventureWorks2025 reste la source de lecture des deux premières parties, pas un lieu d'expérimentation avec du SQL dynamique d'écriture.

## Cahier des charges

- Créer la procédure `dbo.usp_LBD_P09_Recherche` dans `LBD_GestionCommerciale` avec `@Prefixe nvarchar(30)`, `@PrixMinimum decimal(10,2)`, `@Tri sysname` et `@Sens nvarchar(4)`.
- Le préfixe est un **texte littéral** : `CLAV` désigne les références commençant par ces lettres ; aucune interprétation des caractères `%` ou `_` comme motifs n'est exigée. Tu peux comparer `LEFT(Reference, LEN(@Prefixe))` avec la valeur fournie.
- Trier uniquement sur `Reference`, `Libelle`, `PrixCatalogue` ; direction `ASC` ou `DESC`. Tout autre choix doit être rejeté par un `THROW` explicite.
- Le seuil doit être positif ou nul ; les valeurs `NULL` non définies doivent être refusées. Ajouter un ordre de départage sur `Reference`.
- Conserver la valeur de référence et le seuil **en paramètres de `sp_executesql`**. `QUOTENAME` protège exclusivement le nom de colonne validé.
- Aucune table ne doit être créée, modifiée ou supprimée par **l'exécution** de la procédure ; seule sa définition est persistante.

## Plan de construction

1. Commencer par un `SELECT` fixe qui retourne les références `CLAV-...`.
2. Ajouter le filtre de prix et valider trois cas : seuil zéro, seuil positif, aucun article.
3. Extraire les critères dans des paramètres nommés et écrire les validations.
4. Ajouter la liste blanche, puis la construction de `ORDER BY` et `sp_executesql`.
5. Comparer la sortie avec une requête fixe équivalente sur les mêmes données.
6. Exécuter les tests négatifs et vérifier l'absence d'effets durables sur `dbo.Produit`.

## Recette minimale

| Entrée | Résultat attendu |
|---|---|
| Préfixe `CLAV`, seuil 0 | Clavier du jeu initial, si inchangé |
| Préfixe vide, seuil 20, tri prix DESC | Tous les produits au-dessus du seuil, triés par prix |
| Tri `MotDePasse` | Erreur 50296 et aucun rapport exécuté |
| Direction `INVA` | Erreur 50297 |
| Seuil -1 ou préfixe NULL | Erreur 50295 |
| Préfixe `INCONNU` | Aucune ligne, sans erreur |

> [!question]- Projet — Réaliser avant de regarder la correction
> Livre une procédure paramétrée, une fiche de recette et des relevés de tests. Vérifie que tu peux expliquer **pourquoi `QUOTENAME` seul ne suffit pas** à autoriser un identifiant.

> [!tip]- Indices
> N'utilise pas de concaténation pour `@Prefixe` ou `@PrixMinimum`. Place ces variables dans la chaîne SQL sous des noms de paramètres, puis transmets leurs valeurs via `sp_executesql`. Pour le préfixe littéral, `LEFT(Reference, LEN(@PPrefixe)) = @PPrefixe` évite la sémantique particulière de `LIKE`.

> [!success]- Corrigé et explication
> Le script `67 - Projet recherche commerciale securisee.sql` contient la **procédure complète**, ses deux appels positifs et le test négatif sur la colonne interdite.
>
> Le préfixe et le prix sont transmis comme **valeurs** typées. La colonne et le sens sont les seuls fragments SQL dynamiques, après contrôle de leur liste blanche. L'ajout de la référence en deuxième clé de tri limite les ordres ambigus en cas de prix identique. Le `THROW` rend les erreurs observables par l'appelant.
>
> **Vérifier aussi** la méthode : comparer le résultat de la procédure à une requête fixe sur les mêmes données ; constater que le nombre de lignes de `dbo.Produit` ne change pas après les appels.

**Livrables :** `Projet09_Recherche.sql`, `Projet09_Recette.md`, six tests et justification de la paramétrisation.

- [ ] **Projet 09 terminé** : procédure, critères, gestion des cas négatifs et absence de modification des produits vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]
