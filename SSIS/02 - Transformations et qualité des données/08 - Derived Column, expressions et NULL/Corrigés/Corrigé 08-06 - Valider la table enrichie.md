---
title: "Corrigé 08-06 - Valider la table enrichie"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-08]
---

# Corrigé 08-06 - Valider la table enrichie

**Énoncé :** [[Atelier 08-06 - Valider la table enrichie]].

## Démarche corrigée

SQL : `SELECT MotifRejet, COUNT(*) AS Nb FROM dbo.TauxEnrichis GROUP BY MotifRejet ORDER BY MotifRejet;` → `CANAL_INCONNU:1`, `CODE_INVALIDE:1`, `OK:7`, `TAUX_NON_POSITIF:1`. Deuxième exécution avec purge : mêmes nombres. Les rejets techniques restent hors table enrichie.

## Vérification et piège

Le mot « qualité » dans le nom de transformation n’empêche pas encore les lignes métier invalides d’être chargées : c’est CH09 qui les sépare.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 08-06 - Valider la table enrichie|Revoir l'atelier]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
