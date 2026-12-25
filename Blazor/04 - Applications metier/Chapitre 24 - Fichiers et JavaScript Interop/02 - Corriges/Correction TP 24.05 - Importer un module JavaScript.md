---
type: corrige
parcours: blazor
lot: 8
chapitre: 24
atelier: "24.05"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 24.05 — Importer un module JavaScript

## Démarche proposée

`module = await JS.InvokeAsync<IJSObjectReference>("import", "./js/browserTools.js")` puis `module.InvokeVoidAsync("focusElement", elementRef)` au clic.

## Vérification pas à pas

Tester rafraîchissement puis bouton et navigation retour.

**Résultat attendu :** Le bouton fait le focus et aucun appel JS ne se produit pendant la pré-rendu.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.05 - Importer un module JavaScript|TP 24.05 — Importer un module JavaScript]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|Chapitre 24]] · [[01 - Tableau de bord|Suivi]]
