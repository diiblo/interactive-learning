---
title: "Corrigé 18-01 - Dessiner l architecture des conteneurs"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-18]
---

# Corrigé 18-01 - Dessiner l architecture des conteneurs

**Énoncé :** [[Atelier 18-01 - Dessiner l architecture des conteneurs]] · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Démarche et correction

La hiérarchie claire est `Foreach` **autour** des deux séquences. `Foreach` réalise la répétition ; `Sequence` regroupe les tâches. `VerifierNombre` doit précéder `JournalSucces`. Le conteneur de préparation n'assure pas à lui seul que toutes les lignes ont été validées dans SQL.

## Vérification

**Preuve :** plan nommé avec deux séquences et un lien de `Success` de l'une vers l'autre.

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 18-01 - Dessiner l architecture des conteneurs|Revenir à l’atelier]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs|Retour au cours]]
