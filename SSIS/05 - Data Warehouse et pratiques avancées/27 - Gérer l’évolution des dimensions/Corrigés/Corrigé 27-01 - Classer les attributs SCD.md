---
title: "Corrigé 27-01 - Classer les attributs SCD"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-27]
---

# Corrigé 27-01 — Classer les attributs SCD

**Atelier associé :** [[Atelier 27-01 - Classer les attributs SCD]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. La clé métier `CodeDeviseNet` reste stable.
2. Un libellé peut être Type 1 si on veut seulement corriger les étiquettes, ou Type 2 si on doit garder la valeur historique ; notre scénario choisit Type 2.
3. La différence n’est pas purement technique : l’exigence analytique décide.

## Critères de vérification

**Attendu :** Type 1 écrase ; Type 2 historise via une nouvelle clé ; code métier stable.

**Point de vigilance :** L’illustration EUR est fictive et ne représente pas un changement monétaire réel.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 27-01 - Classer les attributs SCD|Retour à l'atelier]] · [[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]]
