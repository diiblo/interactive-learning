---
title: "Corrigé 26-04 - Alimenter dates et canaux"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-26]
---

# Corrigé 26-04 — Alimenter dates et canaux

**Atelier associé :** [[Atelier 26-04 - Alimenter dates et canaux]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. `DateKey` est `INT` comme `20261001`, tandis que `DateTaux` est `DATE`.
2. Les canaux correspondent à WEB, API et PARTNER.
3. Un second lancement n’insère pas de doublons grâce aux clés métier et aux Lookup.

## Critères de vérification

**Attendu :** 8 dates distinctes et 3 canaux WEB/API/PARTNER pour les CSV fournis.

**Point de vigilance :** Veille à ne pas convertir les dates avec un format local ambigu.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 26-04 - Alimenter dates et canaux|Retour à l'atelier]] · [[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]]
