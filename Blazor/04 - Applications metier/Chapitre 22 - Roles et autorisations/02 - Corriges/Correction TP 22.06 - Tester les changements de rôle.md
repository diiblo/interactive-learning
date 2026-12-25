---
type: corrige
parcours: blazor
lot: 8
chapitre: 22
atelier: "22.06"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 22.06 — Tester les changements de rôle

## Démarche proposée

Utiliser UserManager.AddToRoleAsync depuis une routine admin, mettre à jour le schéma si nécessaire, forcer reconnexion pour renouveler le cookie, tester après suppression du rôle.

## Vérification pas à pas

Compte connecté avant et après changement de rôle ; captures du 403 ou accès refusé.

**Résultat attendu :** Après reconnexion, claims effectifs ; le retrait bloque l’accès.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.06 - Tester les changements de rôle|TP 22.06 — Tester les changements de rôle]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|Chapitre 22]] · [[01 - Tableau de bord|Suivi]]
