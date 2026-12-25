---
type: corrige
parcours: blazor
lot: 8
chapitre: 22
atelier: "22.05"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 22.05 — Isoler les données par utilisateur

## Démarche proposée

`db.TimeEntries.SingleOrDefaultAsync(e => e.Id == id && e.OwnerId == userId)` puis refuser si null, avec audit sans détails sensibles ; ne jamais copier OwnerId du formulaire.

## Vérification pas à pas

Deux utilisateurs, interception d’une URL ou appel avec autre ID.

**Résultat attendu :** A ne voit que A ; B ne lit ni ne modifie A, même en changeant l’ID.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.05 - Isoler les données par utilisateur|TP 22.05 — Isoler les données par utilisateur]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|Chapitre 22]] · [[01 - Tableau de bord|Suivi]]
