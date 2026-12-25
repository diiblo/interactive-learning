---
title: "Corrigé 08-05 - Construire le motif de rejet"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-08]
---

# Corrigé 08-05 - Construire le motif de rejet

**Énoncé :** [[Atelier 08-05 - Construire le motif de rejet]].

## Démarche corrigée

Expression : `LEN(CodeDeviseNet) != 3 ? "CODE_INVALIDE" : (MoyenNum <= 0 || ClotureNum <= 0) ? "TAUX_NON_POSITIF" : (CanalNet != "WEB" && CanalNet != "API" && CanalNet != "PARTNER") ? "CANAL_INCONNU" : "OK"`. Construire ceci **dans Derived 2** ; les 10 lignes typées produisent 7 `OK` et un exemplaire de chaque motif métier.

## Vérification et piège

L’ordre des tests affecte le motif attribué si une ligne contient plusieurs anomalies ; noter explicitement cette priorité.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 08-05 - Construire le motif de rejet|Revoir l'atelier]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
