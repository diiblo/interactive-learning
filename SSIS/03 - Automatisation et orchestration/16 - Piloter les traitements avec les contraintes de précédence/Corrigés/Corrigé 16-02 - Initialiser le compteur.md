---
title: "Corrigé 16-02 - Initialiser le compteur"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-16]
---

# Corrigé 16-02 - Initialiser le compteur

**Énoncé :** [[Atelier 16-02 - Initialiser le compteur]] · **Cours :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]]

## Démarche et correction

L'Expression Task **assigne** zéro avant le Data Flow. `Row Count` compte les lignes qui le traversent et, avec un fichier vide, conserve la valeur 0. Sans reset au tour suivant, la condition `> 0` pourrait être évaluée à tort. À la sortie de chaque exécution, comparer les valeurs de variable et SQL.

## Vérification

```sql
SELECT Etat,NbLignes,FichierSource FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH16' ORDER BY JournalId DESC;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 16-02 - Initialiser le compteur|Revenir à l’atelier]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Retour au cours]]
