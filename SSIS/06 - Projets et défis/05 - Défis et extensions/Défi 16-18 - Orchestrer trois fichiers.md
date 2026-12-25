---
title: "Défi 16-18 - Orchestrer trois fichiers"
formation: SSIS
suivi_parcours: ssis-v3
type: defi
tags: [ssis, defi]
---


# Défi — Orchestrer trois fichiers (16–18)

**Contexte :** un service dépose trois fichiers contenant des taux fictifs. Un collègue doit pouvoir relancer l'import sans détruire d'autres données, comprendre ce qui s'est passé et diagnostiquer une anomalie.

## Mission (60 à 90 min)

Sans recopier le corrigé, crée **un seul package** `Defi1618.dtsx` qui :

1. Parcourt seulement les fichiers `taux_lot_*.csv` du dossier `Entree` grâce à Foreach File.
2. Récupère le chemin complet dans une variable ; ne dépend pas d'un ordre de traitement garanti.
3. Regroupe préparation/import et validation/journalisation dans deux Sequence Containers.
4. Remet le compteur à zéro **pour chaque fichier** et convertit explicitement les colonnes.
5. Purge uniquement les lignes de la provenance du fichier courant avant rechargement.
6. Vérifie en SQL la concordance `Row Count` / `COUNT(*)` avant le journal de succès.
7. Journalise au moins fichier, chapitre `CH18`, état et nombre de lignes ; prévoit une branche d'échec.

## Scénarios à faire réellement

| Test | Attendu | Preuve minimale |
|---|---|---|
| Exécution 1 avec A/B/C | 7, 8, 6, total **21** | SQL de répartition et journal |
| Exécution 2 identique | total **21** | SQL après relance |
| Dossier avec fichier vide **isolé** | compteur **0** | branche `VIDE` sur package de test ou extension |
| Fichier invalide **isolé** | erreur explicite et pas de faux succès | messages SSIS et log observé |

## Livrables pour auto-évaluation

- Capture du Control Flow avec Foreach et deux Sequence Containers.
- Capture de la propriété `ConnectionString` liée à la variable.
- Résultat de `04_audit_final_16_18.sql` après CH18 sur le jeu canonique.
- Petit compte-rendu : comment le package traite un fichier, évite les doublons, décide du succès et se comporte en cas d'erreur.

## Barème de validation

- [ ] Les trois fichiers sont réellement lus et leur provenance est conservée.
- [ ] Les 21 lignes sont présentes ; relance stable.
- [ ] Le compte de chaque fichier est validé par SQL **avant** le journal de succès.
- [ ] Un fichier invalide est détecté sans falsifier l'état du package.
- [ ] Je sais expliquer la portée des variables et la fonction des conteneurs.

**Indication, pas solution intégrale :** reprends [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]] puis [[Chapitre 18 - Organiser les traitements avec des conteneurs]]. La vraie mise en production (archivage, reprise après panne, déploiement et projet multi-fichiers complet) est abordée **après le chapitre 19**.

[[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Retour au lot]]
