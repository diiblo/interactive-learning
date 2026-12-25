---
title: "Corrigé 26-01 - Définir le grain du fait"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-26]
---

# Corrigé 26-01 — Définir le grain du fait

**Atelier associé :** [[Atelier 26-01 - Définir le grain du fait]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. `Ligne=1` apparaît dans A et B : `Ligne` seule n’est pas une clé.
2. `DateTaux+CodeDeviseNet` peut aussi se répéter ; il ne faut pas écraser ces occurrences.
3. Chaque fait référence `DeviseKey,DateKey,CanalKey` et contient deux taux décimaux.

## Critères de vérification

**Attendu :** Grain `(FichierSource,Ligne)` ; deux fichiers différents ne sont pas dédupliqués.

**Point de vigilance :** Les taux sont non additifs : éviter les sommes pour l’analyse.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 26-01 - Définir le grain du fait|Retour à l'atelier]] · [[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]]
