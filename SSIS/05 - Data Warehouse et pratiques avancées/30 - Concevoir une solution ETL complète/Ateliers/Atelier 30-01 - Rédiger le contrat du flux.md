---
title: "Atelier 30-01 - Rédiger le contrat du flux"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-30]
---

# Atelier 30-01 — Rédiger le contrat du flux

**Contexte :** [[Chapitre 30 - Concevoir une solution ETL complète]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Formuler un contrat de données vérifiable.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Pars des trois CSV canoniques (7/8/6) et du modèle `Contrat_donnees_30.md`.
2. Énonce colonnes, types, grain `(FichierSource,Ligne)`, rejets et historisation temporelle.
3. Écris un tableau reliant chaque règle à un contrôle SQL ou SSIS.
4. Explique pourquoi deux observations de taux identiques issues de A et B ne sont pas un doublon selon ce contrat.

## Critères de validation

**Résultat attendu :** Un contrat complet : 21 lignes attendues, 6 devises, 8 dates, 3 canaux, 7 versions SCD.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 30-01 - Rédiger le contrat du flux]] · [[Chapitre 28 - Optimiser les performances SSIS]].
