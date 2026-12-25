---
title: "Corrigé 13-05 - Centraliser sans perdre la cause"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-13]
---

# Corrigé 13-05 - Centraliser sans perdre la cause

**Énoncé :** [[Atelier 13-05 - Centraliser sans perdre la cause]] · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Démarche et correction

La vue expose 6 lignes issues des trois sources. L’expression `"CH13_BASE"` ajoute le lot ; `ErrorCode/ErrorColumn` restent NULL pour METIER et REFERENCE.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT TypeRejet,COUNT(*) AS N FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE' GROUP BY TypeRejet;
```

## Erreur fréquente

Ne pas faire un `SELECT DISTINCT` qui masque la provenance d’une ligne.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 13-05 - Centraliser sans perdre la cause|Revenir à l'atelier]] · [[Chapitre 13 - Gérer les données rejetées]]
