---
title: "Défi 13-15 - Industrialiser un chargement"
formation: SSIS
suivi_parcours: ssis-v3
type: defi
tags: [ssis, defi]
---

# Défi 13–15 — Industrialiser un chargement

**Finalité :** préparer le futur **Projet 03** (chapitres 14–19) sans utiliser prématurément Foreach Loop ou Script Task.

## Contexte

Une équipe reçoit des fichiers de taux dans un répertoire Windows. Elle veut changer **le dossier**, **le nom de fichier** et **l'identifiant du lot** sans recopier un package, et garder chaque rejet consultable.

## Travail demandé

1. Prouver que `CH13_CentraliserRejets` conserve **6** rejets de trois natures distinctes.
2. Prouver que `CH14_VariablesEtCompteurs` conserve **7** lignes et inscrit un bilan **7** dans SQL.
3. Lancer le **même** `CH15_ImportParametre` pour `CH15_BASE=7` puis `CH15_VARIANTE=8`.
4. Rejouer les packages sur les mêmes `LotId` : les volumes doivent rester identiques.
5. Modifier temporairement le nom de fichier vers `absent.csv`, observer l'erreur, restaurer le bon chemin puis réexécuter.

## Pièces de preuve

- Diagramme simple des trois packages (`.dtsx` locaux, construits par toi).
- Capture des paramètres et variables (en masquant les secrets éventuels).
- Export texte du résultat de `04_audit_13_15.sql` après les trois étapes.
- Bilan de 10 lignes : problème rencontré, diagnostic, correction, ce qui sera automatisé ensuite (sans le mettre déjà en œuvre).

## Grille

| Critère | Acceptation |
|---|---|
| Traçabilité | 6 rejets, 3 motifs de catégories ; numéros de source conservés |
| Compteurs | 7 chargements dans le lot 14 ; bilan = table |
| Paramètres | 7 et 8 avec un seul package ; les lots coexistent |
| Relance | pas de doublon sur un lot déjà traité |
| Débogage | panne de fichier attribuée au bon paramètre |

**Remarque :** ce défi est un bilan intermédiaire, **pas le Projet 03 complet**. Le traitement multi-fichiers par boucle sera étudié aux chapitres 17–19.

[[Chapitre 13 - Gérer les données rejetées]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
