---
title: "Atelier 14-03 - Construire la source réutilisable"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-14]
---

# Atelier 14-03 - Construire la source réutilisable

**Durée estimée :** 35 min · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Situation et objectif

Lire les sept lignes issues de CH09 avec une source unique.

## Travail à faire

Dans `CH14_VariablesEtCompteurs.dtsx`, créer Execute SQL Task de purge du LotId, Data Flow OLE DB Source avec `UNION ALL` des tables valides, Derived Column `LotId` puis destination.

## Ce que tu dois prouver

7 lignes CH14_BASE et uniquement les numéros 1,2,3,4,5,8,9.

## Critères de réussite

- [ ] J'ai réalisé moi-même la manipulation ou la requête sur mon environnement de laboratoire.
- [ ] J'ai conservé une preuve observable (sortie SQL, résultat de flux ou capture pertinente).
- [ ] Je sais expliquer la cause d'une erreur ou d'un résultat différent.

**Après tentative :** [[Corrigé 14-03 - Construire la source réutilisable]] · [[Chapitre 14 - Utiliser les variables SSIS]]
