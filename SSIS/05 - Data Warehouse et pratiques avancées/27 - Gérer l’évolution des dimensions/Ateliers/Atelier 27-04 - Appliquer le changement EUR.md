---
title: "Atelier 27-04 - Appliquer le changement EUR"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-27]
---

# Atelier 27-04 — Appliquer le changement EUR

**À faire après :** [[Chapitre 27 - Gérer l’évolution des dimensions]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Créer une nouvelle version sans écraser l’ancienne.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Lance `12_27_procedure_type2.sql` pour créer la procédure.
2. Appelle-la avec EUR, `Euro - libellé actualisé`, date d’effet `2026-10-06`.
3. Appelle-la avec CHF et `Franc suisse` : aucun changement réel attendu.
4. Interroge les versions EUR avec `14_27_controles_lecture.sql`.

## Livrable et validation

**À rendre :** Deux versions EUR avec validités distinctes et preuve de non-changement CHF.

**Résultat attendu après manipulation réelle :** 7 versions en tout, 6 courantes, 2 EUR, 1 CHF.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** La transaction SQL n’historise pas automatiquement une correction rétroactive complexe.

**Correction à consulter ensuite :** [[Corrigé 27-04 - Appliquer le changement EUR]].

[[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
