---
title: "Corrigé 26-06 - Prouver les volumes du DW"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-26]
---

# Corrigé 26-06 — Prouver les volumes du DW

**Atelier associé :** [[Atelier 26-06 - Prouver les volumes du DW]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. Deux lignes égales dans des fichiers différents sont deux faits différents au grain retenu.
2. La moyenne des taux a besoin d’un périmètre : devise, dates et éventuellement canal.
3. L’absence d’AdventureWorksDW2025 ne bloque pas le mini DW du cours.

## Critères de vérification

**Attendu :** 21/6/8/3, aucune FK manquante ; exploration AdventureWorks facultative.

**Point de vigilance :** Évite une analyse trompeuse par somme des taux.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 26-06 - Prouver les volumes du DW|Retour à l'atelier]] · [[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]]
