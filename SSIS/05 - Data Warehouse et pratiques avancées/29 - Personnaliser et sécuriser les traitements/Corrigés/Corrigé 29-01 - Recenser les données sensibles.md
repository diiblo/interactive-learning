---
title: "Corrigé 29-01 - Recenser les données sensibles"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-29]
---

# Corrigé 29-01 — Recenser les données sensibles

**Exercice :** [[Atelier 29-01 - Recenser les données sensibles]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. Les paramètres de chemin peuvent être publiables ou confidentiels selon le contexte.
2. Les mots de passe en dur dans `.dtsx`, `.md` ou un dépôt sont à exclure.
3. La visibilité des logs doit faire partie de l’audit.

## Résultat cible

Une cartographie de 5 à 10 points de fuite potentiels avec une mesure de réduction adaptée.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 29-01 - Recenser les données sensibles]] · [[Chapitre 29 - Personnaliser et sécuriser les traitements]].
