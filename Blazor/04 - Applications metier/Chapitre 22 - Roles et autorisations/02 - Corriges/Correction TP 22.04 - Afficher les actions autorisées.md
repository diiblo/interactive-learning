---
type: corrige
parcours: blazor
lot: 8
chapitre: 22
atelier: "22.04"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 22.04 — Afficher les actions autorisées

## Démarche proposée

`<AuthorizeView Policy="AdministrerTemps"><Authorized><NavLink href="/admin-temps">Administration</NavLink></Authorized></AuthorizeView>`. `[Authorize]` sur page obligatoire.

## Vérification pas à pas

Forcer URL en membre après suppression du lien.

**Résultat attendu :** Le lien n’apparaît qu’au bon rôle ; accès direct refusé sinon.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.04 - Afficher les actions autorisées|TP 22.04 — Afficher les actions autorisées]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|Chapitre 22]] · [[01 - Tableau de bord|Suivi]]
