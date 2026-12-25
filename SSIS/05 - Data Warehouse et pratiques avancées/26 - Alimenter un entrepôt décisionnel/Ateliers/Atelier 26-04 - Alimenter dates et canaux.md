---
title: "Atelier 26-04 - Alimenter dates et canaux"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-26]
---

# Atelier 26-04 — Alimenter dates et canaux

**À faire après :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Créer les axes de temps et de canal.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Utilise `SELECT DISTINCT DateTaux` comme source de `DFT_DimDate`.
2. Calcule `DateKey` au format AAAAMMJJ et renseigne Année, Mois, Jour.
3. Dans `DFT_DimCanal`, charge `SELECT DISTINCT CanalNet`, puis Lookup No Match vers insertion.
4. Lance `08_26_controles_lecture.sql` pour mesurer le résultat.

## Livrable et validation

**À rendre :** Vue des transformations et comptages de dimensions.

**Résultat attendu après manipulation réelle :** 8 dates distinctes et 3 canaux WEB/API/PARTNER pour les CSV fournis.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Veille à ne pas convertir les dates avec un format local ambigu.

**Correction à consulter ensuite :** [[Corrigé 26-04 - Alimenter dates et canaux]].

[[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
