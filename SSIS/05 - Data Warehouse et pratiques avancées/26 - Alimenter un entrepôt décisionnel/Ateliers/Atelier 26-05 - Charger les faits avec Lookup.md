---
title: "Atelier 26-05 - Charger les faits avec Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-26]
---

# Atelier 26-05 — Charger les faits avec Lookup

**À faire après :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Transformer les clés naturelles en FK valides.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Crée un Data Flow sur `SELECT FichierSource,Ligne,CodeDeviseNet,DateTaux,CanalNet,TauxMoyen,TauxCloture FROM dbo.TauxProjet03`.
2. Ajoute les Lookup vers `DW26_DimDevise`, `DW26_DimDate`, `DW26_DimCanal`.
3. Route chaque No Match vers un diagnostic ; ne convertis pas un non-match en zéro.
4. Charge dans `DW26_FactTaux` via une stratégie de publication relançable ; contrôle 21 lignes.

## Livrable et validation

**À rendre :** Capture du Data Flow complet et de ses chemins de rejet.

**Résultat attendu après manipulation réelle :** 21 faits, aucun fait orphelin et 0 doublon sur `(FichierSource,Ligne)`.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Ne lancer un remplacement complet de la table de faits que dans le laboratoire et en transaction.

**Correction à consulter ensuite :** [[Corrigé 26-05 - Charger les faits avec Lookup]].

[[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
