---
title: "Défi 26-27 - Alimenter et historiser le DW"
formation: SSIS
suivi_parcours: ssis-v3
type: defi
tags: [ssis, defi, chapitre-27]
---

# Défi 26–27 — Alimenter et historiser un Data Warehouse

**Prérequis :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] et [[Chapitre 27 - Gérer l’évolution des dimensions]]. **Durée indicative :** 90 minutes.

## Mission

Sans copier le code SQL de référence dès le départ, construis un enchaînement : **source canonique des 21 lignes → 3 dimensions → fait DW26 → dimension historisée DW27 → fait rattaché à la bonne version**.

## Critères de réussite

1. Tu peux expliquer le grain `(FichierSource,Ligne)` et les répétitions A/B.
2. Les dimensions contiennent 6 devises, 8 dates, 3 canaux et la cible DW26 21 faits, après chargement réel.
3. La modification Type 2 fictive de EUR à `2026-10-06` produit 7 versions dont 6 courantes.
4. Les faits EUR du 03/10 sont liés à l'ancien libellé, les EUR du 07/10 et du 08/10 au nouveau.
5. La réexécution du snapshot ne crée aucune huitième version.
6. Un schéma d'exécution et des captures SQL permettent à une autre personne de comprendre et rejouer le travail en laboratoire.

## Correction différée

Compare ton travail aux `08_26_controles_lecture.sql` et `14_27_controles_lecture.sql`, puis aux corrigés des ateliers 26-05, 26-06, 27-04, 27-05 et 27-06. Aucun statut n'est supposé réussi avant exécution.

- [ ] Défi démontré avec preuves #suivi-ssis-v3

[[Chapitre 25 - Rendre les ETL fiables et relançables|Retour à l'index]]
