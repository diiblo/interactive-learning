---
title: "Corrigé 18-02 - Regrouper la préparation et l import"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-18]
---

# Corrigé 18-02 - Regrouper la préparation et l import

**Énoncé :** [[Atelier 18-02 - Regrouper la préparation et l import]] · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Démarche et correction

Il ne faut pas réécrire les transformations. La nouvelle séquence encapsule les mêmes tâches, la boucle Foreach conserve l'énumération et la table conserve A=7, B=8, C=6. Vérifier les connexions après glisser-déposer : des liens peuvent être redessinés par SSDT et doivent être inspectés.

## Vérification

```sql
SELECT COUNT(*) AS Total FROM dbo.TauxBatch_16_18; -- 21 après exécution complète
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 18-02 - Regrouper la préparation et l import|Revenir à l’atelier]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs|Retour au cours]]
