---
title: "Atelier 17-02 - Mapper le fichier courant"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-17]
---

# Atelier 17-02 - Mapper le fichier courant

**Durée estimée :** 25 min · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Situation et objectif

Récupérer un chemin complet depuis l’énumérateur Foreach File.

## Travail à faire

1. Crée un `Foreach Loop Container` et configure `Foreach File Enumerator`.
2. Saisis le dossier `Entree`, filtre `taux_lot_*.csv`, sans récursion.
3. Choisis `Retrieve file name = Fully qualified`.
4. Dans `Variable Mappings`, associe l'index `0` à `User::FichierCourant` (String).
5. Ajoute un point d'arrêt ou une trace sur le premier tour et relève le chemin.

## Ce que tu dois prouver

**Preuve :** chemin Windows complet constaté et variable mappée à l'index 0.

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 17-02 - Mapper le fichier courant]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]
