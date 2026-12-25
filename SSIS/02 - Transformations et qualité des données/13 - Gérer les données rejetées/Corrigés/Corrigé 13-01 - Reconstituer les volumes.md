---
title: "Corrigé 13-01 - Reconstituer les volumes"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-13]
---

# Corrigé 13-01 - Reconstituer les volumes

**Énoncé :** [[Atelier 13-01 - Reconstituer les volumes]] · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Démarche et correction

Deux erreurs de conversion : 10/11 ; trois rejets métier : 6/7/12 ; une référence absente : 8 (JPY). CH09/CH10 doivent avoir été exécutés avec leurs CSV de base.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT N'Techniques' AS Type, COUNT(*) AS N FROM dbo.RejetsTechniques UNION ALL SELECT N'Metier',COUNT(*) FROM dbo.RejetsMetier UNION ALL SELECT N'Reference',COUNT(*) FROM dbo.TauxSansReference;
```

## Erreur fréquente

Ne pas confondre JPY (valeur valide) avec une conversion impossible.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 13-01 - Reconstituer les volumes|Revenir à l'atelier]] · [[Chapitre 13 - Gérer les données rejetées]]
