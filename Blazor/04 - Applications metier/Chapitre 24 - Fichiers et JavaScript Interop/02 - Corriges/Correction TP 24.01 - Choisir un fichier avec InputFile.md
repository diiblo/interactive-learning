---
type: corrige
parcours: blazor
lot: 8
chapitre: 24
atelier: "24.01"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 24.01 — Choisir un fichier avec InputFile

## Démarche proposée

`<InputFile OnChange="OnSelected" accept=".txt" />` ; vérifier l’extension autorisée et ne pas considérer accept= comme contrôle de sécurité.

## Vérification pas à pas

Essayer un .txt et un .exe renommé ; expliquer la limite.

**Résultat attendu :** La sélection fonctionne ; fichiers inattendus sont rejetés côté logique aussi.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.01 - Choisir un fichier avec InputFile|TP 24.01 — Choisir un fichier avec InputFile]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|Chapitre 24]] · [[01 - Tableau de bord|Suivi]]
