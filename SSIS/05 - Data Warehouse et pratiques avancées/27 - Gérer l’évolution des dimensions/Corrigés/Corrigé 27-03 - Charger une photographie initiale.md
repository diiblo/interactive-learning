---
title: "Corrigé 27-03 - Charger une photographie initiale"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-27]
---

# Corrigé 27-03 — Charger une photographie initiale

**Atelier associé :** [[Atelier 27-03 - Charger une photographie initiale]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. La requête `NOT EXISTS` évite d’initialiser deux fois une devise déjà connue.
2. `ValidFrom=1900-01-01` est une convention du **labo**, pas une date métier historique réelle.
3. Chaque devise possède un `DeviseHistKey` distinct, qui pourra changer pour la même devise à une date ultérieure.

## Critères de vérification

**Attendu :** 6 lignes au total, 6 versions courantes, 1 version par devise.

**Point de vigilance :** Ne stocke pas le code texte à la place de la clé de substitution du fait.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 27-03 - Charger une photographie initiale|Retour à l'atelier]] · [[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]]
