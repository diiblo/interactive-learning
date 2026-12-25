---
title: "Défi final - Auditer un ETL inconnu"
formation: SSIS
suivi_parcours: ssis-v3
type: defi
tags: [ssis, defi, chapitre-30]
---


# Défi final — Auditer un ETL inconnu

**Temps cible :** 60–90 min · **Sans consulter le corrigé.**

Un collègue te donne un package qui : lit tous les fichiers d'un répertoire, met directement les données en table de faits, résout les devises par leur code sans date, écrit les erreurs dans un fichier librement accessible et vide la table de faits avant chaque lancement.

## Travail à réaliser

1. Identifie au moins **6 défauts ou risques** et hiérarchise-les.
2. Propose une architecture corrigée à base de staging, contrôle des volumes, dimensions, Type 2 et publication atomique.
3. Prépare 4 tests négatifs : entête seul, ligne non convertible, conflit archive, chemin hors dossier.
4. Donne les **5 contrôles SQL** qui auraient immédiatement révélé un incident, dont le contrôle de correspondance temporelle.
5. Explique pourquoi un benchmark sur le CSV artificiel 21 000 lignes ne prouve pas à lui seul la vitesse en production.

**Évaluation :** une proposition sans preuve et sans stratégie de reprise n'est pas suffisante. Indique tes hypothèses et les validations à mener.

[[Chapitre 30 - Concevoir une solution ETL complète]] · [[Projet 05 - Alimentation d'un Data Warehouse]].
