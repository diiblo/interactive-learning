---
type: corrige
parcours: blazor
lot: 8
chapitre: 24
atelier: "24.04"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 24.04 — Isoler les fichiers par propriétaire

## Démarche proposée

`db.Files.SingleOrDefaultAsync(f => f.Id == id && f.OwnerId == userId)` ; ne retourne aucun chemin physique ; endpoint télécharge seulement après autorisation.

## Vérification pas à pas

Deux comptes, accès direct à un identifiant étranger.

**Résultat attendu :** B ne peut pas télécharger le fichier de A, même en connaissant son ID.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.04 - Isoler les fichiers par propriétaire|TP 24.04 — Isoler les fichiers par propriétaire]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|Chapitre 24]] · [[01 - Tableau de bord|Suivi]]
