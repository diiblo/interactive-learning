---
title: "Atelier 27-05 - Résoudre la version des faits"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-27]
---

# Atelier 27-05 — Résoudre la version des faits

**À faire après :** [[Chapitre 27 - Gérer l’évolution des dimensions]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Utiliser la date du fait plutôt que la date système.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Prépare `CH27_HistoriserDW.dtsx` à partir de la source `TauxProjet03`.
2. Pour chaque ligne, recherche `CodeDeviseNet` et l’intervalle `ValidFrom ≤ DateTaux < ValidTo` (ou `ValidTo` NULL).
3. Associe ensuite les dimensions date et canal du chapitre 26.
4. Charge `DW27_FactTaux` et compare les EUR du 03/10 à ceux du 07/10 et du 08/10.

## Livrable et validation

**À rendre :** Capture de la résolution temporelle, 21 lignes et 2 clés historiques EUR.

**Résultat attendu après manipulation réelle :** Les EUR antérieures au 06/10 ont l’ancienne clé ; les EUR du 07/10 et 08/10 ont la nouvelle.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Ne lie pas toutes les lignes passées à la version courante.

**Correction à consulter ensuite :** [[Corrigé 27-05 - Résoudre la version des faits]].

[[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
