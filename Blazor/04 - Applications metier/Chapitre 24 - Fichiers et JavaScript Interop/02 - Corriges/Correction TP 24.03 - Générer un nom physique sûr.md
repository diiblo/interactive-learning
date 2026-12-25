---
type: corrige
parcours: blazor
lot: 8
chapitre: 24
atelier: "24.03"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 24.03 — Générer un nom physique sûr

## Démarche proposée

`Path.Combine(root, Path.GetRandomFileName())` après `Directory.CreateDirectory(root)` ; root de configuration serveur, jamais depuis une entrée utilisateur.

## Vérification pas à pas

Contrôler le chemin physique et la non-publication HTTP.

**Résultat attendu :** Un nom avec ../ ne détermine jamais le chemin serveur.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.03 - Générer un nom physique sûr|TP 24.03 — Générer un nom physique sûr]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|Chapitre 24]] · [[01 - Tableau de bord|Suivi]]
