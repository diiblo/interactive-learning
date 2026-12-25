---
title: "Atelier 27-06 - Rejouer sans nouvelle version"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-27]
---

# Atelier 27-06 — Rejouer sans nouvelle version

**À faire après :** [[Chapitre 27 - Gérer l’évolution des dimensions]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Valider l’idempotence Type 2 et la qualité du fait.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Réexécute `usp_DW27_AppliquerType2` avec **exactement** le même libellé et la même devise EUR.
2. Relance le chargement des 21 faits selon la stratégie transactionnelle du labo.
3. Avec `14_27_controles_lecture.sql`, vérifie 7 versions, 6 courantes, 21 faits et aucune période chevauchante.
4. Teste sur papier un changement daté avant `ValidFrom` : dois-tu le laisser passer ?

## Livrable et validation

**À rendre :** Preuve de deux passages sans augmentation de versions et fiche de cas rétroactif.

**Résultat attendu après manipulation réelle :** Pas de huitième version ; toujours 21 faits ; cas rétroactif à traiter séparément.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Un incident réel sur un flux tardif exige une politique de réparation explicite.

**Correction à consulter ensuite :** [[Corrigé 27-06 - Rejouer sans nouvelle version]].

[[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
