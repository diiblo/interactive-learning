---
type: correction
parcours: blazor
lot: 9
chapitre: 27
numero: "27.06"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 27.06 — Simuler les rôles et préparer la CI

## Démarche de référence

Avec bUnit récent, `var auth=AddAuthorization(); auth.SetAuthorized("Alice"); auth.SetRoles("Administrateur")` avant `Render<AdminLink>()`. Dans un autre test : `auth.SetRoles("Membre")` et `Assert.Empty(cut.FindAll("a[href='/admin']"))`. Ajouter un test d’intégration API car bUnit ne garantit pas la protection serveur.

## Vérification attendue

Lien visible pour admin et absent pour membre ; une vérification API supplémentaire est notée comme restant à faire.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Un test bUnit valide un comportement de composant ; il ne remplace pas une recette API ou navigateur.

[[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.06 - Simuler les rôles et préparer la CI|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
