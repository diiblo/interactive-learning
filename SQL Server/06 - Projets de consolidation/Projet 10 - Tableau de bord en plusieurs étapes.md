---
title: "Projet 10 — Tableau de bord en plusieurs étapes"
type: projet
parcours: sql-server-lbd
partie: 5
ordre: 10
prerequis: 29
obligatoire: false
tags: [sql-server, consolidation, projet, optionnel]
---

# Projet 10 — Tableau de bord en plusieurs étapes

> [!info] Consolidation facultative
> [[Chapitre 29 - Travailler avec des tables temporaires et des variables table|Chapitre 29]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** Construire trois vues métier successives à partir d’une seule table temporaire de commandes.

**Base de travail :** `LBD_GestionCommerciale`. **AdventureWorks2025 reste en lecture seule.**

## Cahier des charges

- Créer une `#temp` avec numéro, date, statut et montant par commande.
- Première vue : détail trié par date et référence.
- Deuxième vue : synthèse par statut avec sommes et nombre de commandes.
- Troisième vue : commandes de montant au moins 100.
- Ajouter un index unique sur le numéro temporaire, sans jamais créer d’index dans les tables historiques.
- Supprimer `#temp` avant de terminer.

## Plan recommandé

1. Écrire et vérifier le regroupement par commande. 2. Matérialiser ce résultat. 3. Créer les vues successives. 4. Contrôler les totaux et la suppression.

## Recette attendue

La base initiale présente 2 commandes, montant total 248.30 ; `COM-002` passe le seuil 100, `COM-001` non. Après le projet, la table temporaire a disparu.

> [!question]- Projet — Travail autonome
> Construis ta propre solution, livre un SQL exécutable et une fiche de recette ; ne consulte la correction qu'une fois le cahier des charges et les tests traités.

> [!tip]- Indice
> La clé unique est possible car la première étape agrège par numéro de commande ; n’indexe pas une table déjà supprimée.

> [!success]- Corrigé expliqué
> ```sql
> SELECT c.NumeroCommande,c.DateCommande,c.Statut,
>        SUM(l.Quantite*l.PrixUnitaire) AS Montant
> INTO #P10
> FROM dbo.Commande AS c JOIN dbo.LigneCommande AS l ON l.CommandeID=c.CommandeID
> GROUP BY c.NumeroCommande,c.DateCommande,c.Statut;
> SELECT * FROM #P10 ORDER BY DateCommande,NumeroCommande;
> SELECT Statut,COUNT(*) AS Nb,SUM(Montant) AS Total FROM #P10 GROUP BY Statut;
> SELECT NumeroCommande FROM #P10 WHERE Montant>=100;
> DROP TABLE #P10;
> ```
>
> **Pourquoi :** La table temporaire matérialise une seule ligne par commande pour les trois présentations ; la somme n’est pas répétée après chaque jointure.
>
> **Script complet de référence :** `71 - Projet facultatif rapport trois vues.sql`. Les scénarios doivent être validés avec les résultats SSMS du laboratoire.

**Livrables :** SQL, captures ou sorties, tableau de recette, documentation du périmètre d'écriture.

- [ ] **Projet 10 terminé** : livrables, critères et cas limites vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
