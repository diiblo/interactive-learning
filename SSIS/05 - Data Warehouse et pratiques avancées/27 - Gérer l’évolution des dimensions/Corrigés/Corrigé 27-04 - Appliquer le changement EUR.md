---
title: "Corrigé 27-04 - Appliquer le changement EUR"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-27]
---

# Corrigé 27-04 — Appliquer le changement EUR

**Atelier associé :** [[Atelier 27-04 - Appliquer le changement EUR]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. Ancienne EUR : `ValidFrom=1900-01-01, ValidTo=2026-10-06, IsCurrent=0`.
2. Nouvelle EUR : `ValidFrom=2026-10-06, ValidTo=NULL, IsCurrent=1`.
3. La procédure traite la valeur CHF inchangée comme un no-op et ne crée aucune version.

## Critères de vérification

**Attendu :** 7 versions en tout, 6 courantes, 2 EUR, 1 CHF.

**Point de vigilance :** La transaction SQL n’historise pas automatiquement une correction rétroactive complexe.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 27-04 - Appliquer le changement EUR|Retour à l'atelier]] · [[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]]
