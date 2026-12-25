---
title: "Étape 21 — Consolider un rapport de commandes en plusieurs phases"
type: jalon
parcours: sql-server-lbd
partie: 5
ordre: 21
prerequis: 29
obligatoire: true
tags: [sql-server, fil-rouge, pratiques-professionnelles]
---

# Étape 21 — Consolider un rapport de commandes en plusieurs phases

> [!info] Fil rouge — obligatoire
> [[Chapitre 29 - Travailler avec des tables temporaires et des variables table|Chapitre 29]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** La direction veut un rapport en deux passes : une ligne par commande, puis un total par statut. Le rapport intermédiaire doit pouvoir être inspecté séparément.

**Environnement :** `LBD_GestionCommerciale`. La base `AdventureWorks2025` n'est jamais modifiée. Ce jalon se réalise après le chapitre **29**.

## Cahier des charges

1. Calculer dans une `#temp` le montant de chaque commande **ayant au moins une ligne**.
2. Conserver numéro, statut et montant, puis produire un tableau trié par numéro.
3. Regrouper la table temporaire par statut ; chaque commande ne doit être comptée qu'une fois.
4. Sortir une liste d'anomalies dont le montant serait négatif ; elle doit être vide avec les données initiales.
5. Supprimer la table temporaire à la fin. Interdire toute écriture dans `dbo.Commande`.

## Recette obligatoire

| Test | Résultat attendu |
|---|---|
| `COM-001` | Montant 99.30 dans la base de départ |
| `COM-002` | Montant 149.00 dans la base de départ |
| Statut `Confirmee` initial | 2 commandes, total 248.30 |
| Montants négatifs | 0 ligne sur le jeu fourni |
| Après exécution | Table temporaire supprimée, commandes intactes |

Les montants évolueront si les chapitres précédents ont volontairement modifié les commandes ; comparer alors avec les données présentes, pas seulement avec les valeurs initiales.

> [!question]- Travail autonome — Jalon 21
> Construis la solution dans `Jalon21.sql`, prépare les relevés de test et explique les décisions techniques. Consulte le corrigé seulement après une première tentative.

> [!tip]- Indice
> Décompose les responsabilités et vérifie le résultat intermédiaire avant l'étape suivante. Ne modifie aucune commande historique pour satisfaire le test.

> [!success]- Corrigé expliqué — Jalon 21
> ```sql
> IF OBJECT_ID(N'tempdb..#FR21') IS NOT NULL DROP TABLE #FR21;
> SELECT c.NumeroCommande,c.Statut,
>        SUM(l.Quantite*l.PrixUnitaire) AS Montant
> INTO #FR21
> FROM dbo.Commande AS c
> JOIN dbo.LigneCommande AS l ON l.CommandeID=c.CommandeID
> GROUP BY c.NumeroCommande,c.Statut;
> SELECT * FROM #FR21 ORDER BY NumeroCommande;
> SELECT Statut,COUNT(*) AS Nb,SUM(Montant) AS Total
> FROM #FR21 GROUP BY Statut;
> SELECT NumeroCommande FROM #FR21 WHERE Montant<0;
> DROP TABLE #FR21;
> ```
>
> **Pourquoi :** L’agrégation est faite avant la consolidation, ce qui évite de compter plusieurs fois les lignes d’une commande. La table locale rend l’audit intermédiaire observable puis disparaît.
>
> **Script de référence :** `70 - Fil rouge rapport de commandes multi phases.sql`. Les extraits sont destinés à SSMS, mais cette livraison n'a pas été exécutée sur un serveur SQL Server 2025.

**Livrables :** Un SQL de rapport, deux résultats contrôlés, une sortie d’anomalies et une note sur `COUNT(*)` après jointure.

- [ ] **Jalon 21 validé** : fonctionnalité, tests et limites documentés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
