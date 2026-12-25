---
type: corrige
parcours: blazor
lot: 8
chapitre: 23
atelier: "23.05"
tags: [blazor, corrige, lot-08]
---

# Corrigé TP 23.05 — Distinguer annulation et erreur

## Démarche proposée

`catch (OperationCanceledException) when (ct.IsCancellationRequested) { logger.LogInformation("Annulé"); throw; }` ; traiter la cancel séparément de l’échec.

## Vérification pas à pas

Annuler explicitement puis provoquer une exception distincte.

**Résultat attendu :** Annulation journalisée au bon niveau ; exceptions réelles conservées.

## Si cela échoue

- Vérifie d'abord la version .NET et le mode interactif.
- Compare les noms de fichiers, namespaces et services du projet existant ; n'ajoute pas de `Program.cs` ou d'Identity en double.
- Pour les accès aux données, vérifie les autorisations côté serveur et non seulement l'affichage de l'interface.

> Corrigé pédagogique : il ne prouve pas que le code a été compilé ou exécuté sur ton poste.

[[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/01 - Ateliers/TP 23.05 - Distinguer annulation et erreur|TP 23.05 — Distinguer annulation et erreur]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/00 - Cours|Chapitre 23]] · [[01 - Tableau de bord|Suivi]]
