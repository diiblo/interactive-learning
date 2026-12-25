---
title: "Corrigé 14-03 - Construire la source réutilisable"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-14]
---

# Corrigé 14-03 - Construire la source réutilisable

**Énoncé :** [[Atelier 14-03 - Construire la source réutilisable]] · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Démarche et correction

La requête source rassemble 3 WEB + 4 autres avec `UNION ALL` ; les 7 numéros distincts sont 1,2,3,4,5,8,9.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT Ligne,CodeDeviseNet FROM dbo.TauxChargementVariable WHERE LotId=N'CH14_BASE' ORDER BY Ligne;
```

## Erreur fréquente

Utiliser `UNION ALL` : `UNION` peut masquer des doublons en entrée.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 14-03 - Construire la source réutilisable|Revenir à l'atelier]] · [[Chapitre 14 - Utiliser les variables SSIS]]
