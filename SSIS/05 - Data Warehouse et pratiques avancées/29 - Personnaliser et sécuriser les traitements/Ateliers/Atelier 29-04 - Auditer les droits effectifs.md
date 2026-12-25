---
title: "Atelier 29-04 - Auditer les droits effectifs"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-29]
---

# Atelier 29-04 — Auditer les droits effectifs

**Contexte :** [[Chapitre 29 - Personnaliser et sécuriser les traitements]] · **Durée indicative :** 20–40 min · **Priorité :** réaliser avant d’ouvrir le corrigé.

## Mission

Appliquer le principe du moindre privilège.

## À réaliser dans SSDT, SSMS ou le laboratoire

1. Exécute `05_29_droits_lecture.sql` sous le compte de laboratoire prévu pour le job.
2. Observe les résultats de HAS_PERMS_BY_NAME, sans créer de login, rôle ou GRANT.
3. Rédige une matrice : lire Entrée, écrire Archive, lire référentiels, exécuter publication, lire journaux.
4. Compare ton besoin au rôle `ssis_admin` et explique pourquoi il est excessif pour le traitement nominal.

## Critères de validation

**Résultat attendu :** Matrice de permissions minimales et capture des droits observés du compte de test.

- [ ] J’ai effectué les manipulations sur mon environnement de laboratoire.
- [ ] J’ai enregistré captures, compteurs et/ou logs réels, ou signalé le blocage.
- [ ] Je peux expliquer la cause des erreurs et justifier les décisions techniques.

**Attention :** ne pas exécuter les opérations d’écriture ou tests négatifs sur une production. L’intitulé « attendu » ne constitue pas une preuve d’exécution.

**À consulter ensuite :** [[Corrigé 29-04 - Auditer les droits effectifs]] · [[Chapitre 28 - Optimiser les performances SSIS]].
