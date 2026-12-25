---
title: "Étape 11 — Corriger et annuler une commande de test"
type: jalon
parcours: sql-server-lbd
partie: 3
ordre: 11
prerequis: 19
obligatoire: true
tags: [sql-server, fil-rouge, update, delete, controle]
---

# Étape 11 — Corriger et annuler une commande de test

> [!info] Navigation
> [[Chapitre 19 - Modifier et supprimer des données sans accident|Prérequis 19]] · [[Étape 10 - Charger un jeu de commandes controle|Jalon 10]] · [[01 - Tableau de bord|Progression]] · [[Étape 12 - Ajouter des controles et une vue commerciale|Jalon suivant →]]

**Commande métier :** le service commercial a saisi une commande de test puis souhaite l'annuler. Il veut conserver la **trace de l'en-tête** (numéro et client), mais retirer la ligne réservée au test. L'objectif est de pratiquer à la fois `UPDATE` et `DELETE`, sans modifier `COM-001` ni `COM-002`.

**Livrables :** `Jalon11_Annulation.sql` et `Jalon11_Recette.md`, avec preuves avant/après. Pour un modèle complet reproductible, utilise `39 - Fil rouge commande de test corrigee.sql`.

## Données de travail

Le nouveau numéro **`COM-FR11-001`** est réservé à cet exercice. Il doit appartenir à `ada.martin@example.test`, être daté du 1er février 2026 et démarrer avec le statut `Brouillon`. Une ligne provisoire y référence un clavier. Les commandes historiques `COM-001` et `COM-002` ne doivent être ni modifiées, ni supprimées.

**Préparation :** les scripts `31`, `32`, `33` ont été exécutés. Vérifie `DB_NAME()` avant toute écriture.

## Missions ordonnées

1. **Inspecter les commandes existantes.** Retrouve `COM-001`, `COM-002` et, si elle existe déjà, `COM-FR11-001`. Vérifie que `NumeroCommande` est unique.
2. **Préparer la commande de test.** Si elle n'existe pas, crée son en-tête par une recherche du client via e-mail, puis sa ligne par une recherche du produit via référence. Le script `39` fournit les gardes avancés de rejouabilité déjà utilisés au chapitre 18.
3. **Prévisualiser la cible.** Avant `UPDATE`, affiche le statut de la commande de test seule.
4. **Annuler sans effacer l'historique.** Mets le statut à `Annulee` avec un `WHERE` sur le numéro de commande ; utilise `OUTPUT` pour montrer le changement de statut.
5. **Supprimer seulement la ligne temporaire.** Utilise `DELETE` avec une jointure vers le numéro réservé et prouve qu'aucune ligne de `COM-001` ni `COM-002` n'a été effacée.
6. **Tester un deuxième passage.** Relance le script modèle et constate que l'état final reste : commande annulée, zéro ligne associée.

## Recette chiffrée, limitée au jeu connu

| Document | Après le jalon | Nombre de lignes |
|---|---|---:|
| `COM-FR11-001` | Présent, statut `Annulee` | 0 |
| `COM-001` | Toujours `Confirmee` | 2 |
| `COM-002` | Toujours `Confirmee` | 1 |

Cette recette suppose que le jeu de démonstration du chapitre 18 n'a pas été modifié hors des ateliers. Si tu avais déjà changé ces commandes, identifie l'écart avant de conclure.

> [!tip]- Indices progressifs
> **1.** `UPDATE dbo.Commande SET Statut = N'Annulee' WHERE NumeroCommande = N'COM-FR11-001'` vise un document métier unique.
>
> **2.** `DELETE l FROM dbo.LigneCommande AS l JOIN dbo.Commande AS co ...` permet de viser l'enfant depuis la référence parent.
>
> **3.** `COUNT(l.ProduitID)` avec `LEFT JOIN` donne zéro pour la commande annulée sans lignes.
>
> **4.** Pour rendre le script répétable, les insertions de préparation doivent utiliser `NOT EXISTS` sur les clés métier.

> [!success]- Corrigé expliqué : la partie mutation
> ```sql
> USE [LBD_GestionCommerciale];
> -- Le script 39 contient la préparation de la commande de test.
> UPDATE dbo.Commande
> SET Statut = N'Annulee'
> OUTPUT DELETED.Statut AS Avant, INSERTED.Statut AS Apres
> WHERE NumeroCommande = N'COM-FR11-001';
>
> DELETE l
> FROM dbo.LigneCommande AS l
> INNER JOIN dbo.Commande AS co ON co.CommandeID = l.CommandeID
> WHERE co.NumeroCommande = N'COM-FR11-001';
>
> SELECT co.NumeroCommande, co.Statut,
>        COUNT(l.ProduitID) AS NombreLignes
> FROM dbo.Commande AS co
> LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> WHERE co.NumeroCommande IN (N'COM-FR11-001', N'COM-001', N'COM-002')
> GROUP BY co.NumeroCommande, co.Statut
> ORDER BY co.NumeroCommande;
> ```
>
> L'instruction de suppression porte sur les **lignes de test**, pas sur la table des commandes. Le `LEFT JOIN` de recette maintient la commande annulée visible avec zéro ligne. `OUTPUT` prouve la modification ciblée, mais seule la requête de contrôle finale prouve son état après exécution. Le script `39` ajoute la préparation sûre et une condition évitant de refaire inutilement l'`UPDATE` d'une commande déjà annulée.

## Compte rendu attendu

Dans `Jalon11_Recette.md`, indique le numéro visé, le statut avant/après, le nombre de lignes supprimées, le résultat du second passage et la preuve que les commandes initiales sont conservées. Explique pourquoi annuler logiquement un **en-tête** et supprimer physiquement une **ligne de test** sont deux décisions différentes.

- [ ] **Jalon 11 validé** : annulation vérifiée, zéro ligne de test, commandes historiques conservées, compte rendu rédigé. #suivi-sql-server-lbd

[[Chapitre 19 - Modifier et supprimer des données sans accident|← Chapitre 19]] · [[Étape 12 - Ajouter des controles et une vue commerciale|Jalon 12 après le chapitre 20]] · [[01 - Tableau de bord|Progression]]
