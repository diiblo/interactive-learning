---
title: "Corrigé 18-04 - Valider chaque fichier dans SQL"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-18]
---

# Corrigé 18-04 - Valider chaque fichier dans SQL

**Énoncé :** [[Atelier 18-04 - Valider chaque fichier dans SQL]] · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Démarche et correction

La requête calcule `COUNT(*)` pour la provenance courante et compare à `NbChargees`. Elle lance `THROW 51618` si les comptes divergent ; la branche de journal de succès ne doit pas se déclencher. Un contrôle réel entre le Data Flow et l'audit évite les faux positifs.

## Vérification

```sql
SELECT Etape,Etat,FichierSource,NbLignes FROM dbo.JournalBatch_16_18
WHERE Etape=N'CH18' ORDER BY JournalId DESC;
```

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 18-04 - Valider chaque fichier dans SQL|Revenir à l’atelier]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs|Retour au cours]]
