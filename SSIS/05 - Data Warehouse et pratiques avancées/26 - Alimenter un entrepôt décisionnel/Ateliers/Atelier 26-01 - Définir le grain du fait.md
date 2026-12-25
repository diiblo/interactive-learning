---
title: "Atelier 26-01 - Définir le grain du fait"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-26]
---

# Atelier 26-01 — Définir le grain du fait

**À faire après :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Choisir l’identité de l’observation avant tout groupement.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Ouvre A et B ; compare les lignes 1 et 2 des deux fichiers.
2. Propose une clé métier pour chaque observation dans le mini DW.
3. Explique si les deux lignes EUR du 01/10 présentes dans deux fichiers doivent être fusionnées.
4. Trace sur papier une étoile : 1 fait, 3 dimensions.

## Livrable et validation

**À rendre :** Schéma simple avec grain clairement écrit.

**Résultat attendu après manipulation réelle :** Grain `(FichierSource,Ligne)` ; deux fichiers différents ne sont pas dédupliqués.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Les taux sont non additifs : éviter les sommes pour l’analyse.

**Correction à consulter ensuite :** [[Corrigé 26-01 - Définir le grain du fait]].

[[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
