---
title: "Corrigé 13-02 - Capturer Error Output"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-13]
---

# Corrigé 13-02 - Capturer Error Output

**Énoncé :** [[Atelier 13-02 - Capturer Error Output]] · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Démarche et correction

Les lignes 10 et 11 sortent en erreur. `N/A` casse le type numérique ; `2026-15-01` casse la date. `ErrorColumn` est un lineage ID technique, dépendant du package.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT LigneSource,TauxMoyenSource,DateTauxSource,ErrorCode,ErrorColumn FROM dbo.RejetsTechniques ORDER BY TRY_CONVERT(INT,LigneSource);
```

## Erreur fréquente

Ne pas mapper la colonne convertie qui a échoué ; mapper sa valeur brute.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 13-02 - Capturer Error Output|Revenir à l'atelier]] · [[Chapitre 13 - Gérer les données rejetées]]
