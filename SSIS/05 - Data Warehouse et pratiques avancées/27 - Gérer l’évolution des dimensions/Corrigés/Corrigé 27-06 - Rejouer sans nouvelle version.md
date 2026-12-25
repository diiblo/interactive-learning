---
title: "Corrigé 27-06 - Rejouer sans nouvelle version"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-27]
---

# Corrigé 27-06 — Rejouer sans nouvelle version

**Atelier associé :** [[Atelier 27-06 - Rejouer sans nouvelle version]] · **Contexte :** laboratoire `SSIS_Lab`, à adapter aux chemins et droits réellement configurés.

## Démarche attendue

1. La procédure ne crée pas de ligne quand le libellé est déjà identique.
2. Le chargement du fait est une photographie réécrite **dans une seule transaction SQL en labo**.
3. La procédure refuse une date d’effet non postérieure à la version courante pour un changement de valeur.

## Critères de vérification

**Attendu :** Pas de huitième version ; toujours 21 faits ; cas rétroactif à traiter séparément.

**Point de vigilance :** Un incident réel sur un flux tardif exige une politique de réparation explicite.

Si l'environnement SSIS n'a pas été exécuté, ce corrigé donne **la méthode et le résultat cible**, pas une preuve de réussite. Documente les écarts avec les logs.

[[Atelier 27-06 - Rejouer sans nouvelle version|Retour à l'atelier]] · [[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]]
