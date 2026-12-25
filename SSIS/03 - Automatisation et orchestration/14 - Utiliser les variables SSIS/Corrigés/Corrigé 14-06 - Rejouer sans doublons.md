---
title: "Corrigé 14-06 - Rejouer sans doublons"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-14]
---

# Corrigé 14-06 - Rejouer sans doublons

**Énoncé :** [[Atelier 14-06 - Rejouer sans doublons]] · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Démarche et correction

Purge WHERE LotId dynamique avant Data Flow, bilan écrit sur succès. La clé `(LotId,Ligne)` protège aussi des doublons.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT LotId,COUNT(*) AS N FROM dbo.TauxChargementVariable GROUP BY LotId ORDER BY LotId;
```

## Erreur fréquente

Ne jamais exécuter `TRUNCATE` sur une table contenant plusieurs lots.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 14-06 - Rejouer sans doublons|Revenir à l'atelier]] · [[Chapitre 14 - Utiliser les variables SSIS]]
