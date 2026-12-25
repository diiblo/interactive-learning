---
title: "Atelier 15-03 - Paramétrer la connexion CSV"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-15]
---

# Atelier 15-03 - Paramétrer la connexion CSV

**Durée estimée :** 25 min · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Situation et objectif

Construire une expression ConnectionString à partir des paramètres.

## Travail à faire

Créer `NomFichier` package et `DossierEntree` projet ; configurer un Flat File Connection Manager, expression `@[$Project::DossierEntree] + "\\" + @[$Package::NomFichier]`. Prévisualiser le chemin.

## Ce que tu dois prouver

Le chemin évalué pointe vers le fichier de base existant.

## Critères de réussite

- [ ] J'ai réalisé moi-même la manipulation ou la requête sur mon environnement de laboratoire.
- [ ] J'ai conservé une preuve observable (sortie SQL, résultat de flux ou capture pertinente).
- [ ] Je sais expliquer la cause d'une erreur ou d'un résultat différent.

**Après tentative :** [[Corrigé 15-03 - Paramétrer la connexion CSV]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
