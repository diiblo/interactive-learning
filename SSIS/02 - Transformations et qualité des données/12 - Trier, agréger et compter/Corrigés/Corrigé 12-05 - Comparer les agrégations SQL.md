---
title: "Corrigé 12-05 - Comparer les agrégations SQL"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-12]
---

# Corrigé 12-05 - Comparer les agrégations SQL

**Exercice :** [[Atelier 12-05 - Comparer les agrégations SQL]] · **Cours :** [[Chapitre 12 - Trier, agréger et compter]].

## Démarche et réponse attendue

`COUNT(*)` sur `TauxRapproches` = 8, `COUNT(Ligne)` = 8, `COUNT(DISTINCT Statut)` = 3. `GROUP BY Statut` produit les groupes 6/1/1 ; ils doivent correspondre **ligne à ligne** à `SyntheseStatut`. Le script `03_controles_10_12.sql` propose la comparaison et signale les écarts.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT COUNT(*) AS Lignes,COUNT(DISTINCT Statut) AS Groupes
FROM dbo.TauxRapproches;
```

## Erreur à éviter

Comparer deux compteurs n’ayant pas le même périmètre conduit à un faux diagnostic.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 12-05 - Comparer les agrégations SQL|Retour à l'atelier]] · [[Chapitre 12 - Trier, agréger et compter|Retour au chapitre]]
