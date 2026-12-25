---
title: "Corrigé 17-01 - Préparer le dossier Foreach"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-17]
---

# Corrigé 17-01 - Préparer le dossier Foreach

**Énoncé :** [[Atelier 17-01 - Préparer le dossier Foreach]] · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Démarche et correction

L'énumérateur doit trouver exactement A, B, C dans `Entree`. Le jeu canonique a 7, 8, 6 lignes. Le filtre des fichiers par nom et la séparation physique des tests évitent une entrée vide ou invalide durant l'exécution normale.

## Vérification

| A | B | C | Total |
|---:|---:|---:|---:|
| 7 | 8 | 6 | 21 |

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 17-01 - Préparer le dossier Foreach|Revenir à l’atelier]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Retour au cours]]
