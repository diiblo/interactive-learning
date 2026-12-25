---
type: corrige
parcours: blazor
lot: 8
chapitre: 22
atelier: "22.03"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 22.03 — Définir une policy administrateur

## Démarche proposée

`builder.Services.AddAuthorizationBuilder().AddPolicy("AdministrerTemps", p => p.RequireRole("Administrateur"));` et attribut `[Authorize(Policy="AdministrerTemps")]` sur page routée.

## Vérification pas à pas

Saisir URL directement avec 3 comptes.

**Résultat attendu :** Anonyme et membre refusés ; administrateur autorisé.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.03 - Définir une policy administrateur|TP 22.03 — Définir une policy administrateur]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|Chapitre 22]] · [[01 - Tableau de bord|Suivi]]
