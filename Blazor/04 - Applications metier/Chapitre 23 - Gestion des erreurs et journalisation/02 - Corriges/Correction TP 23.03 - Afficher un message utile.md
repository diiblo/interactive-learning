---
type: corrige
parcours: blazor
lot: 8
chapitre: 23
atelier: "23.03"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 23.03 — Afficher un message utile

## Démarche proposée

Dans catch DbUpdateException, logger.LogError(ex, "Enregistrement...") puis `message = "Enregistrement impossible pour le moment.";`. Ne pas avaler toutes les exceptions.

## Vérification pas à pas

Déclencher l’erreur en laboratoire, constater UI et console.

**Résultat attendu :** L’UI ne contient ni stack trace ni chaîne SQL.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.03 - Afficher un message utile|TP 23.03 — Afficher un message utile]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/00 - Cours|Chapitre 23]] · [[01 - Tableau de bord|Suivi]]
