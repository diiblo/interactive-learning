---
type: correction
parcours: blazor
lot: 10
chapitre: 28
numero: "28.05"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 28.05 — Rendre le formulaire accessible au clavier

## Démarche et solution de référence

Remplacer `<div @onclick="Save">` par `<button type="button" @onclick="Save">Enregistrer</button>`. Éviter le placeholder comme seul nom. Associer `<label for="task-title">Titre</label>` à `<InputText id="task-title" ... />` et `<ValidationMessage For="@(() => model.Title)" />`. Vérifier que la validation DataAnnotations contient `[Required]`. Un contrôle qui ne peut être activé qu'à la souris ne réussit pas le TP.

## Critère de validation

Le formulaire est utilisable sans souris ; les erreurs sont lisibles, le focus est visible et l’ordre suit la lecture.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/01 - Ateliers/TP 28.05 - Rendre le formulaire accessible au clavier|Retour au TP]] · [[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
