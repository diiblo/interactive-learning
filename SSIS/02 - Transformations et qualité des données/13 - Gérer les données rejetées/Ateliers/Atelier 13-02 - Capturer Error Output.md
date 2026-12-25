---
title: "Atelier 13-02 - Capturer Error Output"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-13]
---

# Atelier 13-02 - Capturer Error Output

**Durée estimée :** 30 min · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Situation et objectif

Observer la véritable sortie rouge de Data Conversion.

## Travail à faire

Dans une copie de CH09, activer `Redirect row` pour erreurs et troncatures ; brancher un Data Viewer puis `dbo.RejetsTechniques` avec champs bruts, `ErrorCode` et `ErrorColumn`. Exécuter le fichier de base.

## Ce que tu dois prouver

Capturer les deux lignes identifiées et leurs codes SSIS.

## Critères de réussite

- [ ] J'ai réalisé moi-même la manipulation ou la requête sur mon environnement de laboratoire.
- [ ] J'ai conservé une preuve observable (sortie SQL, résultat de flux ou capture pertinente).
- [ ] Je sais expliquer la cause d'une erreur ou d'un résultat différent.

**Après tentative :** [[Corrigé 13-02 - Capturer Error Output]] · [[Chapitre 13 - Gérer les données rejetées]]
