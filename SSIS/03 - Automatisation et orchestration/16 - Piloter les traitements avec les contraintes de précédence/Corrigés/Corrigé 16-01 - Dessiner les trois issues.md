---
title: "Corrigé 16-01 - Dessiner les trois issues"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-16]
---

# Corrigé 16-01 - Dessiner les trois issues

**Énoncé :** [[Atelier 16-01 - Dessiner les trois issues]] · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Démarche et correction

Les deux sorties vertes vérifient **la réussite de la tâche ET la valeur du compteur**. La rouge vérifie uniquement l'échec technique. Pour 7 lignes : `Succes`; pour 0 : `Vide`; pour erreur de conversion non gérée : `Echec`. Une simple flèche verte aurait traité le cas 0 comme un succès chargé.

## Vérification

| Cas | Branche attendue |
|---|---|
| 7 lignes + DFT réussi | `JournalSucces` |
| 0 ligne + DFT réussi | `JournalVide` |
| DFT échoué | `JournalEchec` |

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 16-01 - Dessiner les trois issues|Revenir à l’atelier]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Retour au cours]]
