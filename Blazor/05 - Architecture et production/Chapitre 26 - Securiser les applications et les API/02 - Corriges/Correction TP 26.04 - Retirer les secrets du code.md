---
type: correction
parcours: blazor
lot: 9
chapitre: 26
numero: "26.04"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 26.04 — Retirer les secrets du code

## Démarche de référence

Depuis le projet serveur : `dotnet user-secrets init` puis `dotnet user-secrets set "ConnectionStrings:TimeFlow" "<connexion locale>"`. Vérifier le provider de configuration et ne jamais ajouter de vrais secrets dans des notes Obsidian.

## Vérification attendue

Le projet `.Client` ne contient aucun secret et l’application serveur lit la configuration locale sans la publier.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

L’autorisation et la propriété des données doivent être validées côté serveur.

[[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.04 - Retirer les secrets du code|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
