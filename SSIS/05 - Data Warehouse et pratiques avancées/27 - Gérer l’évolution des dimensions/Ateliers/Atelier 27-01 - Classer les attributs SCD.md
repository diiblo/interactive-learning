---
title: "Atelier 27-01 - Classer les attributs SCD"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-27]
---

# Atelier 27-01 — Classer les attributs SCD

**À faire après :** [[Chapitre 27 - Gérer l’évolution des dimensions]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Choisir Type 1, Type 2 ou fixe selon le besoin.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Pour `CodeDeviseNet`, `Libelle` et `CanalNet`, propose une politique de gestion des changements.
2. Explique le comportement Type 1 et Type 2 sur un libellé de devise.
3. Imagine une analyse au 03/10 puis au 08/10 après un changement au 06/10.
4. Note les règles métier et leur justification.

## Livrable et validation

**À rendre :** Tableau attribut/politique/conséquence.

**Résultat attendu après manipulation réelle :** Type 1 écrase ; Type 2 historise via une nouvelle clé ; code métier stable.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** L’illustration EUR est fictive et ne représente pas un changement monétaire réel.

**Correction à consulter ensuite :** [[Corrigé 27-01 - Classer les attributs SCD]].

[[Chapitre 27 - Gérer l’évolution des dimensions|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
