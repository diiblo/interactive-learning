---
type: corrige
parcours: blazor
lot: 8
chapitre: 24
atelier: "24.06"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 24.06 — Libérer les ressources JS

## Démarche proposée

`try { await module.DisposeAsync(); } catch(JSDisconnectedException) { }` avec garde module != null ; distinguer environnement interactif et rendu statique.

## Vérification pas à pas

Ouvrir/fermer rapidement puis répéter dix navigations.

**Résultat attendu :** Aucune exception non gérée lors de la fermeture rapide d’onglet.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/01 - Ateliers/TP 24.06 - Libérer les ressources JS|TP 24.06 — Libérer les ressources JS]] · [[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|Chapitre 24]] · [[01 - Tableau de bord|Suivi]]
