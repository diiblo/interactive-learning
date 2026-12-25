---
title: "Corrigé 13-03 - Garder les règles métier"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-13]
---

# Corrigé 13-03 - Garder les règles métier

**Énoncé :** [[Atelier 13-03 - Garder les règles métier]] · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Démarche et correction

6 : devise vide ; 7 : taux négatif ; 12 : canal TEST inconnu. Tous sont passés par la conversion, ils échouent ensuite au contrôle de règles ; aucun n’est un `Error Output` technique.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT Ligne,CodeDeviseNet,TauxMoyen,CanalNet,MotifRejet FROM dbo.RejetsMetier ORDER BY Ligne;
```

## Erreur fréquente

Une valeur illégale pour la règle métier peut être correctement typée.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 13-03 - Garder les règles métier|Revenir à l'atelier]] · [[Chapitre 13 - Gérer les données rejetées]]
