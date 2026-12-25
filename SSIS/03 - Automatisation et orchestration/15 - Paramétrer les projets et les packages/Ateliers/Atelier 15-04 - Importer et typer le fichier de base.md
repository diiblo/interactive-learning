---
title: "Atelier 15-04 - Importer et typer le fichier de base"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-15]
---

# Atelier 15-04 - Importer et typer le fichier de base

**Durée estimée :** 40 min · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Situation et objectif

Charger sept lignes typées avec un seul package.

## Travail à faire

Construire Flat File Source → Data Conversion (I4, DBDATE, NUMERIC 12,4) → Derived Column LotId → Row Count → OLE DB Destination `TauxChargementParam`. Réinitialiser uniquement le LotId actif.

## Ce que tu dois prouver

CH15_BASE : 7 lignes, sans erreur de conversion.

## Critères de réussite

- [ ] J'ai réalisé moi-même la manipulation ou la requête sur mon environnement de laboratoire.
- [ ] J'ai conservé une preuve observable (sortie SQL, résultat de flux ou capture pertinente).
- [ ] Je sais expliquer la cause d'une erreur ou d'un résultat différent.

**Après tentative :** [[Corrigé 15-04 - Importer et typer le fichier de base]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
