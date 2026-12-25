---
title: "Corrigé 15-06 - Diagnostiquer un mauvais paramètre"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-15]
---

# Corrigé 15-06 - Diagnostiquer un mauvais paramètre

**Énoncé :** [[Atelier 15-06 - Diagnostiquer un mauvais paramètre]] · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Démarche et correction

Une erreur de chemin/permissions survient avant la lecture des lignes et n’est pas un rejet de conversion. La correction porte sur le paramètre/ConnectionString, pas sur Conditional Split.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT COUNT(*) AS N FROM dbo.TauxChargementParam WHERE LotId=N'CH15_BASE';
```

## Erreur fréquente

Ne pas désactiver globalement la validation pour contourner un fichier absent.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 15-06 - Diagnostiquer un mauvais paramètre|Revenir à l'atelier]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
