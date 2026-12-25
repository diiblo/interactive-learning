---
title: "Corrigé 08-03 - Calculer les écarts"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-08]
---

# Corrigé 08-03 - Calculer les écarts

**Énoncé :** [[Atelier 08-03 - Calculer les écarts]].

## Démarche corrigée

Expression : `(DT_NUMERIC,12,4)(ClotureNum - MoyenNum)`. Après chargement : `SELECT Ligne, EcartTaux FROM dbo.TauxEnrichis WHERE Ligne IN (1,3) ORDER BY Ligne;`. Le premier résultat est 0.0010, le second -0.0100. Le nombre garde une échelle de quatre décimales.

## Vérification et piège

Si tu obtiens 0 sur tous les cas, vérifie le type de conversion ou l’arrondi intermédiaire.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 08-03 - Calculer les écarts|Revoir l'atelier]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
