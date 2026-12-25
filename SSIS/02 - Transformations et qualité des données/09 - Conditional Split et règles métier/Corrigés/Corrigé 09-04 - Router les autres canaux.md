---
title: "Corrigé 09-04 - Router les autres canaux"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-09]
---

# Corrigé 09-04 - Router les autres canaux

**Énoncé :** [[Atelier 09-04 - Router les autres canaux]].

## Démarche corrigée

Règle : `MotifRejet == "OK" && (CanalNet == "API" || CanalNet == "PARTNER")`. SQL : `SELECT CanalNet, COUNT(*) FROM dbo.TauxValidesAutres GROUP BY CanalNet;` donne `API=3`, `PARTNER=1`; lignes 2,3,8,9. La ligne 12 (TEST) va dans RejetsMetier.

## Vérification et piège

Sans parenthèses autour du OU, une erreur de précédence peut autoriser une ligne non OK de PARTNER.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 09-04 - Router les autres canaux|Revoir l'atelier]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
