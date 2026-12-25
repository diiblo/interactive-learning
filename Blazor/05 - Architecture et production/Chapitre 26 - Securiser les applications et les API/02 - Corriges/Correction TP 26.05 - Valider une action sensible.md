---
type: correction
parcours: blazor
lot: 9
chapitre: 26
numero: "26.05"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 26.05 — Valider une action sensible

## Démarche de référence

Validation serveur de durée positive et bornée, date autorisée et projet appartenant au compte ; EF Core plutôt que SQL concaténé ; antiforgery sur actions HTTP liées aux cookies ; conserver des logs structurés neutres.

## Vérification attendue

Une saisie invalide ne modifie pas la base ; pas de message révélant une connexion ou un identifiant secret.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

L’autorisation et la propriété des données doivent être validées côté serveur.

[[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.05 - Valider une action sensible|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
