---
title: "Corrigé 15-05 - Exécuter la variante sans dupliquer"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-15]
---

# Corrigé 15-05 - Exécuter la variante sans dupliquer

**Énoncé :** [[Atelier 15-05 - Exécuter la variante sans dupliquer]] · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Démarche et correction

Ne duplique pas `.dtsx`. Le compteur et la table varient selon les paramètres ; la PK du lot permet la coexistence.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT LotId,COUNT(*) AS N FROM dbo.TauxChargementParam GROUP BY LotId ORDER BY LotId;
```

## Erreur fréquente

Si LotId reste CH15_BASE, la variante écrase le lot de base.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 15-05 - Exécuter la variante sans dupliquer|Revenir à l'atelier]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
