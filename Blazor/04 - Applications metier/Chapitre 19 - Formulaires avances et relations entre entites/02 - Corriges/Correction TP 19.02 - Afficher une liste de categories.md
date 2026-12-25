---
type: corrige
parcours: blazor
lot: 7
chapitre: 19
atelier: 19.02
tags: [blazor, corrige, lot-07]
---
# Corrigé TP 19.02 — Afficher une liste de categories

## Démarche attendue

Utilise `<InputSelect @bind-Value="formulaire.CategorieId"><option value="0">-- Choisir --</option> ...</InputSelect>` ; `[Range(1,int.MaxValue)]` empêche la valeur 0. Vérifie toujours l’existence côté service.

## Vérification

**Résultat attendu :** Sans catégorie sélectionnée, le formulaire ne peut pas enregistrer.

Teste aussi les conditions d'échec et compare les données avant et après l'action. Le corrigé explique la démarche ; il ne signifie pas que l'exercice a été exécuté sur ton poste.

## Point à comprendre

Choisir une catégorie référencée plutôt que taper un identifiant libre. Les vérifications côté navigateur facilitent l'usage, mais les règles qui protègent les données et les comptes s'appliquent sur le serveur.

[[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/01 - Ateliers/TP 19.02 - Afficher une liste de categories|Retour au TP]] · [[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/00 - Cours|Revoir le chapitre]] · [[01 - Tableau de bord|Suivi]]
