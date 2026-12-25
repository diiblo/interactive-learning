---
title: "Atelier 26-06 - Prouver les volumes du DW"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-26]
---

# Atelier 26-06 — Prouver les volumes du DW

**À faire après :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Auditer dimensions, faits et agrégations.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Lance `08_26_controles_lecture.sql`.
2. Compare les 21 faits au total A/B/C, puis 6 devises, 8 dates et 3 canaux.
3. Calcule le nombre de faits par devise et par canal et explique les répétitions entre A et B.
4. Si disponible, lance `09_26_adventureworks_lecture.sql` sans modifier AdventureWorksDW2025.

## Livrable et validation

**À rendre :** Fiche de preuve avec cinq comptages, requête analytique et comparaison AdventureWorks.

**Résultat attendu après manipulation réelle :** 21/6/8/3, aucune FK manquante ; exploration AdventureWorks facultative.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Évite une analyse trompeuse par somme des taux.

**Correction à consulter ensuite :** [[Corrigé 26-06 - Prouver les volumes du DW]].

[[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
