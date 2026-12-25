---
title: "Corrigé 18-05 - Tester un échec sans le masquer"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-18]
---

# Corrigé 18-05 - Tester un échec sans le masquer

**Énoncé :** [[Atelier 18-05 - Tester un échec sans le masquer]] · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Démarche et correction

Une conversion `X` → `DT_I4` doit produire une erreur tant qu'elle n'est pas redirigée et gérée explicitement. Le journal d'échec peut être écrit, mais un Sequence/Foreach/package en erreur **reste potentiellement en échec** suivant les paramètres de propagation et `MaximumErrorCount`. Rien dans ce TP ne garantit de poursuivre les fichiers suivants ; c'est un diagnostic, pas une stratégie de tolérance aux pannes.

## Vérification

```sql
SELECT TOP (10) Etape,Etat,FichierSource FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH18' ORDER BY JournalId DESC;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 18-05 - Tester un échec sans le masquer|Revenir à l’atelier]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs|Retour au cours]]
