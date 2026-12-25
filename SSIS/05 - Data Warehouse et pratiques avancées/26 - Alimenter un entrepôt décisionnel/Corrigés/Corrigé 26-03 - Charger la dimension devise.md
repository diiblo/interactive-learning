---
title: "Corrigé 26-03 - Charger la dimension devise"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-26]
---

# Corrigé 26-03 — Charger la dimension devise

**Atelier associé :** [[Atelier 26-03 - Charger la dimension devise]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. La table cible doit avoir EUR, USD, CHF, GBP, JPY, CAD.
2. Les correspondances déjà présentes sont ignorées ou contrôlées, pas réinsérées.
3. Le CSV de référence garde la correspondance code–libellé ; une incohérence de libellé deviendra un cas Type 1 ou 2 au chapitre 27.

## Critères de vérification

**Attendu :** 6 lignes et toujours 6 après relance, si la source canonique est chargée.

**Point de vigilance :** Ne confonds pas la clé métier `EUR` et la clé technique `DeviseKey`.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 26-03 - Charger la dimension devise|Retour à l'atelier]] · [[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]]
