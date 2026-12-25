---
type: corrige
parcours: blazor
lot: 8
chapitre: 23
atelier: "23.04"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 23.04 — Ajouter une ErrorBoundary

## Démarche proposée

`<ErrorBoundary><ChildContent><ComposantFragile /></ChildContent><ErrorContent><p>Zone indisponible</p></ErrorContent></ErrorBoundary>` au sein d’un rendu Interactive Server.

## Vérification pas à pas

Cliquer et vérifier zone repli + log.

**Résultat attendu :** La zone devient un message de repli, pas une page blanche.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.04 - Ajouter une ErrorBoundary|TP 23.04 — Ajouter une ErrorBoundary]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/00 - Cours|Chapitre 23]] · [[01 - Tableau de bord|Suivi]]
