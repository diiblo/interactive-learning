---
title: "Atelier 27-03 - Charger une photographie initiale"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-27]
---

# Atelier 27-03 — Charger une photographie initiale

**À faire après :** [[Chapitre 27 - Gérer l’évolution des dimensions]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Préparer une première version par devise.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Après le chapitre 26, lance `11_27_initialiser_dim.sql`.
2. Compare `DW26_DimDevise` et `DW27_DimDeviseHist` avant tout changement.
3. Relance l’initialisation et mesure de nouveau le nombre de versions.
4. Note les six clés techniques distinctes du CodeDeviseNet.

## Livrable et validation

**À rendre :** Tableau des 6 codes initiaux et preuve de relance.

**Résultat attendu après manipulation réelle :** 6 lignes au total, 6 versions courantes, 1 version par devise.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Ne stocke pas le code texte à la place de la clé de substitution du fait.

**Correction à consulter ensuite :** [[Corrigé 27-03 - Charger une photographie initiale]].

[[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
