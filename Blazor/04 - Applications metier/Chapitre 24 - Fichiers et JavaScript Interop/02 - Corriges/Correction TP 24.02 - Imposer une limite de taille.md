---
type: corrige
parcours: blazor
lot: 8
chapitre: 24
atelier: "24.02"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 24.02 — Imposer une limite de taille

## Démarche proposée

`await file.OpenReadStream(1_048_576).CopyToAsync(output)` ; rejeter file.Size en préfiltre, mais la protection effective est l’argument maxAllowedSize.

## Vérification pas à pas

Vérifier écriture du petit et refus du gros.

**Résultat attendu :** Petit fichier écrit ; gros fichier refusé ; aucune copie en MemoryStream.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.02 - Imposer une limite de taille|TP 24.02 — Imposer une limite de taille]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|Chapitre 24]] · [[01 - Tableau de bord|Suivi]]
