---
title: "Atelier 28-04 - Tester le chargement Fast Load"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-28]
---

# Atelier 28-04 — Tester le chargement Fast Load

**Contexte :** [[Chapitre 28 - Optimiser les performances SSIS]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Tester Fast Load et ses compromis.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Conserve le même Data Flow et les mêmes colonnes ; compare le mode OLE DB Destination Fast Load à une variante sans chargement groupé, si disponible.
2. Garde les réglages originaux et relève-les : `Rows per batch`, `Maximum insert commit size`, options table lock.
3. Définis une variante où un seul réglage change, puis mesure 3 essais avec reset.
4. Vérifie l’égalité des 21 000 lignes et écris l’effet possible des tailles de commit sur la reprise.

## Critères de validation

**Résultat attendu :** Tableau de mesures et justification d’un réglage retenu ou du maintien de la valeur par défaut.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 28-04 - Tester le chargement Fast Load]] · [[Chapitre 28 - Optimiser les performances SSIS]].
