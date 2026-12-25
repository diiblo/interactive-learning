---
title: "Atelier 18-01 - Dessiner l architecture des conteneurs"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-18]
---

# Atelier 18-01 - Dessiner l architecture des conteneurs

**Durée estimée :** 20 min · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Situation et objectif

Choisir l’emplacement des tâches dans une hiérarchie de conteneurs.

## Travail à faire

1. Dessine `Package → Foreach → SEQ_PreparerEtImporter / SEQ_VerifierEtJournaliser`.
2. Classe `ResetNb`, `PurgerFichier` et `DFT_Importer` dans la première séquence.
3. Classe `VerifierNombre`, `JournalSucces` dans la seconde.
4. Place le journal d'échec sur la branche `Failure` de la première séquence.
5. Explique pourquoi `Foreach` ne doit pas se trouver *dans* une Sequence exécutée une seule fois.

## Ce que tu dois prouver

**Preuve :** plan nommé avec deux séquences et un lien de `Success` de l'une vers l'autre.

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 18-01 - Dessiner l architecture des conteneurs]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs]]
