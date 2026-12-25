---
title: "Corrigé 09-03 - Router les taux WEB"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-09]
---

# Corrigé 09-03 - Router les taux WEB

**Énoncé :** [[Atelier 09-03 - Router les taux WEB]].

## Démarche corrigée

Règle : `MotifRejet == "OK" && CanalNet == "WEB"`. Mappage des huit colonnes vers `dbo.TauxValidesWeb`. Vérification : `SELECT Ligne, CodeDeviseNet, CanalNet FROM dbo.TauxValidesWeb ORDER BY Ligne;` retourne `1 EUR WEB`, `4 EUR WEB`, `5 GBP WEB`.

## Vérification et piège

Une règle WEB seule capterait la ligne 6 en cas de mauvais ordre. Toujours vérifier condition complète et priorité.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 09-03 - Router les taux WEB|Revoir l'atelier]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
