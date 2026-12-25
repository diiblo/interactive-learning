---
title: "Atelier 29-01 - Recenser les données sensibles"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-29]
---

# Atelier 29-01 — Recenser les données sensibles

**Contexte :** [[Chapitre 29 - Personnaliser et sécuriser les traitements]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Inventorier les risques de divulgation.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Liste paramètres de projet, variables, connexions OLE DB, fichiers de configuration, Script Tasks et sorties logs.
2. Classe chaque élément en "non sensible", "potentiellement sensible" ou "secret" ; note l’identité de lecture et d’écriture.
3. Cherche dans une **copie de labo** les valeurs en dur et remplace-les par des placeholders si besoin.
4. Complète `07 - Ressources/28-30 - Performance et projet final/Modeles/Fiche_securite_29.md` sans recopier de vrais secrets.

## Critères de validation

**Résultat attendu :** Une cartographie de 5 à 10 points de fuite potentiels avec une mesure de réduction adaptée.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 29-01 - Recenser les données sensibles]] · [[Chapitre 28 - Optimiser les performances SSIS]].
