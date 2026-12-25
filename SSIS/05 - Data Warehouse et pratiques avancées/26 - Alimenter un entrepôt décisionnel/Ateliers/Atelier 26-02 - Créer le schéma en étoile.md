---
title: "Atelier 26-02 - Créer le schéma en étoile"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-26]
---

# Atelier 26-02 — Créer le schéma en étoile

**À faire après :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] · **Durée indicative :** 20–35 min · **Ne lis pas le corrigé avant la tentative.**

## Mission

Installer les tables avec clés étrangères.

## À réaliser dans Visual Studio/SSDT et/ou SSMS

1. Sur SSIS_Lab en labo, exécute `05_26_creer_etoile.sql`.
2. Dans SSMS, inspecte les trois PK de dimensions et leurs UNIQUE sur les codes métier.
3. Inspecte `DW26_FactTaux` : FK sur les trois dimensions et unicité du grain `(FichierSource,Ligne)`.
4. Rédige une requête de contrôle de l’existence des quatre tables.

## Livrable et validation

**À rendre :** Structure et relations documentées.

**Résultat attendu après manipulation réelle :** 4 tables : 3 dimensions + 1 fait ; aucune ligne de fait n’est créée par le DDL.

- [ ] J'ai réalisé la manipulation sur une instance **de laboratoire**.
- [ ] J'ai enregistré les preuves (captures, exécutions, requêtes, résultats, ou blocage clairement signalé).
- [ ] J'ai expliqué les cas d'erreur sans masquer un échec.

**Attention :** Les objets de laboratoire portent le préfixe `DW26_`.

**Correction à consulter ensuite :** [[Corrigé 26-02 - Créer le schéma en étoile]].

[[Chapitre 26 - Alimenter un entrepôt décisionnel|Retour au cours]] · [[Chapitre 25 - Rendre les ETL fiables et relançables|Index]]
