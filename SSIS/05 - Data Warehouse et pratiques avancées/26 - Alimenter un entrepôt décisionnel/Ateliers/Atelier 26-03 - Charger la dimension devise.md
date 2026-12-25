---
title: "Atelier 26-03 - Charger la dimension devise"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-26]
---

# Atelier 26-03 — Charger la dimension devise

**À faire après :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Insérer uniquement les codes de devise manquants.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Construis `DFT_DimDevise` avec source `SELECT DISTINCT CodeDeviseNet FROM dbo.TauxProjet03`.
2. Lis `devise_reference_26.csv` pour récupérer les libellés (Lookup sur le code) et refuse tout code sans libellé.
3. Lookup sur `DW26_DimDevise.CodeDeviseNet` : insère uniquement le **No Match Output**.
4. Relance le flux et compare les volumes.

## Livrable et validation

**À rendre :** Capture des Lookup, compte de la dimension et preuve de seconde exécution.

**Résultat attendu après manipulation réelle :** 6 lignes et toujours 6 après relance, si la source canonique est chargée.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Ne confonds pas la clé métier `EUR` et la clé technique `DeviseKey`.

**Correction à consulter ensuite :** [[Corrigé 26-03 - Charger la dimension devise]].

[[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
