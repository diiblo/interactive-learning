---
title: "Corrigé 27-05 - Résoudre la version des faits"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-27]
---

# Corrigé 27-05 — Résoudre la version des faits

**Atelier associé :** [[Atelier 27-05 - Résoudre la version des faits]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. Un simple Lookup d’égalité sur EUR ramènerait plusieurs versions ou une mauvaise version.
2. La jointure temporelle fait correspondre le fait à la version valide à sa `DateTaux`.
3. Le corrigé SQL `13_27_solution_faits_historises.sql` valide qu’il existe exactement une version.

## Critères de vérification

**Attendu :** Les EUR antérieures au 06/10 ont l’ancienne clé ; les EUR du 07/10 et 08/10 ont la nouvelle.

**Point de vigilance :** Ne lie pas toutes les lignes passées à la version courante.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 27-05 - Résoudre la version des faits|Retour à l'atelier]] · [[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]]
