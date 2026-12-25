---
title: "Atelier 29-03 - Paramétrer un secret dans SSISDB"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-29]
---

# Atelier 29-03 — Paramétrer un secret dans SSISDB

**Contexte :** [[Chapitre 29 - Personnaliser et sécuriser les traitements]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Relier une variable sensible au catalogue.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Sur un catalogue SSISDB **de laboratoire**, crée une variable sensible de démonstration dans LAB via SSMS.
2. Dans Configure du projet déployé, ajoute une référence à l’environnement LAB et un mapping au paramètre sensible.
3. Exécute le package sans afficher la valeur du paramètre dans un Script Task ni dans un rapport partagé.
4. Compare à RECETTE sur un chemin non sensible ; note uniquement les valeurs non confidentielles.

## Critères de validation

**Résultat attendu :** Deux configurations exécutables sans redéploiement et aucune valeur sensible révélée dans les preuves.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 29-03 - Paramétrer un secret dans SSISDB]] · [[Chapitre 28 - Optimiser les performances SSIS]].
