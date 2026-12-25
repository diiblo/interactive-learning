---
type: correction
parcours: blazor
lot: 10
chapitre: 30
numero: "30.03"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 30.03 — Refactoriser une page trop chargée

## Démarche et solution de référence

Service conceptuel :
```csharp
await using var db = await factory.CreateDbContextAsync(ct);
return await db.WorkItems.AsNoTracking()
    .Where(t => t.OwnerId == currentUserId)
    .OrderBy(t => t.Title)
    .Select(t => new WorkItemDto(t.Id, t.Title))
    .ToListAsync(ct);
```
`currentUserId` doit venir d’un utilisateur authentifié **vérifié côté serveur**, pas d’un champ de formulaire. Les DTO, factory et entités sont spécifiques à ton projet. Pour un accès partagé, utilise une table d’adhésion plutôt qu’une confiance aveugle dans `projectId`. Tester un ID de l’autre utilisateur.

## Critère de validation

La page ne comporte plus de SQL et un compte A ne peut obtenir les tâches du compte B par changement d’identifiant.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/01 - Ateliers/TP 30.03 - Refactoriser une page trop chargée|Retour au TP]] · [[05 - Architecture et production/Chapitre 30 - Architecture qualite et CI-CD/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
