---
type: corrige
parcours: blazor
lot: 8
chapitre: 22
atelier: "22.01"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 22.01 — Cartographier les permissions

## Démarche proposée

Les opérations sur ses temps exigent l’authentification et le contrôle OwnerId. Le rôle admin ouvre seulement une zone administrative déterminée, pas les saisies privées.

## Vérification pas à pas

Tester trois comptes et expliquer chaque refus.

**Résultat attendu :** La matrice refuse les données d’autrui par défaut, y compris au rôle admin.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.01 - Cartographier les permissions|TP 22.01 — Cartographier les permissions]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|Chapitre 22]] · [[01 - Tableau de bord|Suivi]]
