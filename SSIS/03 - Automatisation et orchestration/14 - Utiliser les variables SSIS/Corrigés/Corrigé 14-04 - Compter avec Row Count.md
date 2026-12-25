---
title: "Corrigé 14-04 - Compter avec Row Count"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-14]
---

# Corrigé 14-04 - Compter avec Row Count

**Énoncé :** [[Atelier 14-04 - Compter avec Row Count]] · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Démarche et correction

Le compteur Row Count est alimenté au passage des lignes ; l’égalité avec les lignes effectivement stockées doit être vérifiée en SQL.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT COUNT(*) AS NbSql FROM dbo.TauxChargementVariable WHERE LotId=N'CH14_BASE';
```

## Erreur fréquente

Row Count avant destination n’est pas une preuve que la destination a écrit toutes les lignes.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 14-04 - Compter avec Row Count|Revenir à l'atelier]] · [[Chapitre 14 - Utiliser les variables SSIS]]
