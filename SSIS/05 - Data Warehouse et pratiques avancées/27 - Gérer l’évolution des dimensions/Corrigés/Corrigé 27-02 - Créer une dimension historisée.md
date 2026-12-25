---
title: "Corrigé 27-02 - Créer une dimension historisée"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-27]
---

# Corrigé 27-02 — Créer une dimension historisée

**Atelier associé :** [[Atelier 27-02 - Créer une dimension historisée]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. `ValidFrom` inclus, `ValidTo` exclu ; `NULL` marque la version actuelle.
2. Le CHECK impose `ValidTo>ValidFrom` pour une version expirée.
3. L’index filtré empêche deux `IsCurrent=1` pour EUR mais n’empêche pas deux intervalles passés qui se chevauchent.

## Critères de vérification

**Attendu :** Au plus une version courante par code, sans garantir à lui seul l’absence de chevauchements.

**Point de vigilance :** Les tests de non-chevauchement sont indispensables.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 27-02 - Créer une dimension historisée|Retour à l'atelier]] · [[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]]
