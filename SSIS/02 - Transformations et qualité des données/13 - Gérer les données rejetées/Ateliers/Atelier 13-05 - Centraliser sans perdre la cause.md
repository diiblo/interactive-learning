---
title: "Atelier 13-05 - Centraliser sans perdre la cause"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-13]
---

# Atelier 13-05 - Centraliser sans perdre la cause

**Durée estimée :** 35 min · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Situation et objectif

Créer une table commune de rejets auditables.

## Travail à faire

Créer `CH13_CentraliserRejets.dtsx` : purge ciblée, source `vRejetsSourceCH13`, Derived Column `LotId`, OLE DB Destination `RejetsCentralises`. Mapper les 8 colonnes source plus LotId.

## Ce que tu dois prouver

6 lignes insérées ; vérifier le motif et NULL pour les ErrorCode non techniques.

## Critères de réussite

- [ ] J'ai réalisé moi-même la manipulation ou la requête sur mon environnement de laboratoire.
- [ ] J'ai conservé une preuve observable (sortie SQL, résultat de flux ou capture pertinente).
- [ ] Je sais expliquer la cause d'une erreur ou d'un résultat différent.

**Après tentative :** [[Corrigé 13-05 - Centraliser sans perdre la cause]] · [[Chapitre 13 - Gérer les données rejetées]]
