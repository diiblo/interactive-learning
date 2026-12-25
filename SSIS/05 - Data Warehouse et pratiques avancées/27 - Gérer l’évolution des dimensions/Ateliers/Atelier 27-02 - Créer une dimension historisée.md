---
title: "Atelier 27-02 - Créer une dimension historisée"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-27]
---

# Atelier 27-02 — Créer une dimension historisée

**À faire après :** [[Chapitre 27 - Gérer l’évolution des dimensions]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Définir validités et unicité du courant.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Exécute `10_27_creer_historique.sql` en labo.
2. Vérifie `ValidFrom DATE`, `ValidTo DATE NULL`, `IsCurrent BIT` et la clé `DeviseHistKey`.
3. Examine l’index unique filtré sur `CodeDeviseNet` où `IsCurrent=1`.
4. Explique les bornes `[ValidFrom,ValidTo)` et la limite de cet index pour les périodes historiques.

## Livrable et validation

**À rendre :** Capture du schéma et une explication des bornes.

**Résultat attendu après manipulation réelle :** Au plus une version courante par code, sans garantir à lui seul l’absence de chevauchements.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Les tests de non-chevauchement sont indispensables.

**Correction à consulter ensuite :** [[Corrigé 27-02 - Créer une dimension historisée]].

[[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
