---
title: "Corrigé 08-02 - Normaliser les canaux"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-08]
---

# Corrigé 08-02 - Normaliser les canaux

**Énoncé :** [[Atelier 08-02 - Normaliser les canaux]].

## Démarche corrigée

Expression : `UPPER(TRIM(ISNULL(Canal) ? "" : (DT_WSTR,20)Canal))`. Sur le CSV de base, WEB, API et PARTNER restent identiques. Sur la variante, ` web ` devient `WEB`. Ne pas remplacer `Canal` dans la même Derived si l’on veut comparer brut et net.

## Vérification et piège

Après l’essai, repointer le package de base sur le CSV 12 lignes pour les validations standards.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 08-02 - Normaliser les canaux|Revoir l'atelier]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
