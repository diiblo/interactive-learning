---
title: "Corrigé 13-06 - Contrôler les six rejets"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-13]
---

# Corrigé 13-06 - Contrôler les six rejets

**Énoncé :** [[Atelier 13-06 - Contrôler les six rejets]] · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Démarche et correction

La purge `WHERE LotId=N'CH13_BASE'` empêche le rechargement en double. La PK `(LotId,TypeRejet,LigneSource)` protège l’intégrité mais ne remplace pas la purge.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT COUNT(*) N,COUNT(DISTINCT LigneSource) Distinctes FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE';
```

## Erreur fréquente

Un chargement répété ne doit pas supprimer les rejets d’un autre lot.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 13-06 - Contrôler les six rejets|Revenir à l'atelier]] · [[Chapitre 13 - Gérer les données rejetées]]
