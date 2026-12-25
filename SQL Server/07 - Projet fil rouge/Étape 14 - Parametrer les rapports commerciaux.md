---
title: "Étape 14 — Paramétrer les rapports commerciaux"
type: jalon
parcours: sql-server-lbd
partie: 4
ordre: 14
prerequis: 22
obligatoire: true
tags: [sql-server, fil-rouge, variables, rapport]
---

# Étape 14 — Paramétrer les rapports commerciaux

> [!info] Navigation
> [[Chapitre 22 - Déclarer et utiliser des variables T-SQL|Prérequis 22]] · [[Étape 13 - Enregistrer une commande atomiquement|Jalon précédent]] · [[01 - Tableau de bord|Progression]]

**Contexte :** après les commandes test du jalon 13, l'équipe souhaite afficher un rapport de commande réutilisable sans recopier les numéros métier dans plusieurs filtres. Tu as appris `DECLARE`, `SET` et le calcul d'un agrégat scalaire. **Pas de `IF` ni de procédure stockée à écrire ici.**

## Contrat métier

Ton script `Jalon14_RapportParametre.sql` doit accepter un **paramètre local** `@NumeroCommande` puis produire deux résultats : les lignes associées à la commande et un total historique. Pour la recette obligatoire, utilise **`COM-001`**, dont les lignes ont été fixées au chapitre 18 : deux claviers à 39,90 et une souris à 19,50, total **99,30**. Tu peux tester ensuite `COM-002` (149,00) et un numéro absent.

**Travail demandé :**

1. Vérifier `USE [LBD_GestionCommerciale]` et les tables `dbo.Commande` / `dbo.LigneCommande`.
2. Déclarer `@NumeroCommande nvarchar(30)` et une variable décimale pour le total.
3. Écrire une requête de détails filtrée par `co.NumeroCommande = @NumeroCommande` et triée par référence.
4. Affecter `@TotalHistorique` avec une **sous-requête scalaire** calculée sur les lignes historiques.
5. Réexécuter avec `COM-002` **en modifiant uniquement la variable**.
6. Tester un numéro absent, expliquer pourquoi le calcul `SUM` renvoie `NULL` sans correspondance, et ne pas traduire automatiquement une commande inexistante par « commande à zéro ».

## Recette demandée

| Numéro | Lignes attendues | Total historique attendu |
|---|---|---:|
| `COM-001` | Clavier, 2 ; souris, 1 | 99,30 |
| `COM-002` | Écran, 1 | 149,00 |
| `COM-INCONNUE-14` | Aucune | `NULL` |

Ces montants sont issus des scripts du laboratoire, **pas** des données propres à AdventureWorks2025. La commande n'a pas à être recréée par le jalon. En cas de données locales modifiées intentionnellement, documente l'écart.

> [!tip]- Indices
> **1.** Filtrer par le **numéro métier** plutôt que deviner un `CommandeID`.
>
> **2.** `SUM(Quantite * PrixUnitaire)` donne le total des lignes historiques.
>
> **3.** Garde la déclaration et les deux lectures dans le même lot ; évite `GO` au milieu.

> [!success]- Corrigé commenté
> ```sql
> USE [LBD_GestionCommerciale];
> GO
> DECLARE @NumeroCommande nvarchar(30) = N'COM-001';
> DECLARE @TotalHistorique decimal(12,2);
> SELECT co.NumeroCommande, p.Reference, l.Quantite, l.PrixUnitaire
> FROM dbo.Commande AS co
> INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
> WHERE co.NumeroCommande = @NumeroCommande
> ORDER BY p.Reference;
> SET @TotalHistorique = (
>     SELECT SUM(l.Quantite * l.PrixUnitaire)
>     FROM dbo.Commande AS co
>     INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
>     WHERE co.NumeroCommande = @NumeroCommande
> );
> SELECT @NumeroCommande AS Commande, @TotalHistorique AS TotalHistorique;
> ```
>
> La variable remplace les valeurs répétées dans les filtres. Le premier résultat affiche les lignes, le second une valeur unique. `SUM` sur zéro ligne renvoie `NULL` ; tu apprendras au jalon 15 à tester explicitement l'existence de la commande avant de distinguer les deux situations. Le fichier `47 - Fil rouge criteres parametres.sql` regroupe les variantes de recette.

**Livrables :** le script, trois captures ou relevés de résultats et deux phrases sur `NULL` et les prix historiques.

- [ ] **Jalon 14 validé** : trois numéros testés, total historique expliqué et données de référence inchangées. #suivi-sql-server-lbd

[[Étape 15 - Valider le statut d une commande|Jalon suivant après le chapitre 23]] · [[01 - Tableau de bord|Progression]]
