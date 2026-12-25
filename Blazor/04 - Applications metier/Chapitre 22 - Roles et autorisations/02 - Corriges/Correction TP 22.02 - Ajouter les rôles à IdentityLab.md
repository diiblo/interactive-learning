---
type: corrige
parcours: blazor
lot: 8
chapitre: 22
atelier: "22.02"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 22.02 — Ajouter les rôles à IdentityLab

## Démarche proposée

Ajouter `.AddRoles<IdentityRole>()` sur l’IdentityBuilder existant. Vérifier migrations EF et tables AspNetRoles/AspNetUserRoles. Ne pas enregistrer Identity une seconde fois.

## Vérification pas à pas

dotnet build puis migrations de labo ; inscription et connexion d’un membre.

**Résultat attendu :** Application démarre ; rôles stockés ; connexion existante fonctionne.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.02 - Ajouter les rôles à IdentityLab|TP 22.02 — Ajouter les rôles à IdentityLab]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|Chapitre 22]] · [[01 - Tableau de bord|Suivi]]
