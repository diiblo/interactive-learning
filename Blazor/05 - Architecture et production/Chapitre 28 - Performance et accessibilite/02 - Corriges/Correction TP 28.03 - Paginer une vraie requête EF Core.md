---
type: correction
parcours: blazor
lot: 10
chapitre: 28
numero: "28.03"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 28.03 — Paginer une vraie requête EF Core

## Démarche et solution de référence

Extrait de référence :
```csharp
var q = db.WorkItems.AsNoTracking()
    .Where(x => x.Title.Contains(search))
    .OrderBy(x => x.Id);
var count = await q.CountAsync(ct);
var items = await q.Skip(pageIndex * pageSize)
    .Take(pageSize)
    .Select(x => new TaskSummary(x.Id, x.Title))
    .ToListAsync(ct);
```
Valider `pageIndex >= 0` et une taille bornée (par exemple 1 à 100) avant d’exécuter la requête. `TaskSummary` et `db` proviennent de ton projet. Compare au code qui fait `ToListAsync()` avant `Skip` : dans ce dernier cas toutes les lignes ont déjà traversé l’accès SQL. Assure la stabilité du tri, par identifiant notamment.

## Critère de validation

La page 0 renvoie au plus 20 enregistrements, la page 1 ne les répète pas et le total est calculé séparément.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/01 - Ateliers/TP 28.03 - Paginer une vraie requête EF Core|Retour au TP]] · [[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
