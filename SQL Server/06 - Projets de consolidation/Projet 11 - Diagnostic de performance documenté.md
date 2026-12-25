---
title: "Projet 11 — Diagnostic de performance documenté"
type: projet
parcours: sql-server-lbd
partie: 5
ordre: 11
prerequis: 30
obligatoire: false
tags: [sql-server, consolidation, projet, optionnel]
---

# Projet 11 — Diagnostic de performance documenté

> [!info] Consolidation facultative
> [[Chapitre 30 - Mesurer et optimiser les requêtes|Chapitre 30]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** Remettre une courte note technique sur une recherche de préfixe : mesures, plan et proposition de modification éventuelle.

**Base de travail :** `LBD_GestionCommerciale`. **AdventureWorks2025 reste en lecture seule.**

## Cahier des charges

- Préparer `Ex30_ProduitPerf` avec 2 000 lignes.
- Comparer égalité, `LIKE N'PERF-01%'` et `LEFT(CodeProduit,7)=N'PERF-01'`.
- Relever `STATISTICS IO` à trois reprises pour chaque variante.
- Conserver le plan réel dans SSMS, lorsqu’il est disponible, et noter les estimations.
- Proposer une amélioration seulement si le protocole la justifie ; mentionner les coûts des écritures.

## Plan recommandé

1. Enregistrer un état initial (index, taille). 2. Exécuter les mesures à froid/chaud si possible. 3. Comparer des résultats identiques. 4. Conclure avec limites de l’échantillon.

## Recette attendue

Les deux recherches par préfixe doivent produire les mêmes codes sur le jeu du script 72. Les chiffres d’IO ne sont pas figés : ils doivent provenir de SSMS.

> [!question]- Projet — Travail autonome
> Construis ta propre solution, livre un SQL exécutable et une fiche de recette ; ne consulte la correction qu'une fois le cahier des charges et les tests traités.

> [!tip]- Indice
> Ne confonds jamais « moins de lectures » et « durée garantie plus faible sur toutes les machines ».

> [!success]- Corrigé expliqué
> ```sql
> SET STATISTICS IO ON;
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf WHERE CodeProduit LIKE N'PERF-01%';
> SELECT CodeProduit FROM dbo.Ex30_ProduitPerf WHERE LEFT(CodeProduit,7)=N'PERF-01';
> SET STATISTICS IO OFF;
> SELECT name,type_desc FROM sys.indexes
> WHERE object_id=OBJECT_ID(N'dbo.Ex30_ProduitPerf');
> ```
>
> **Pourquoi :** Le protocole isole la forme du prédicat ; les observations des lectures et plans, et non une croyance sur les index, conduisent à la recommandation.
>
> **Script complet de référence :** `75 - Projet facultatif protocole de mesures.sql`. Les scénarios doivent être validés avec les résultats SSMS du laboratoire.

**Livrables :** SQL, captures ou sorties, tableau de recette, documentation du périmètre d'écriture.

- [ ] **Projet 11 terminé** : livrables, critères et cas limites vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
