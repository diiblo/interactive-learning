---
type: correction
parcours: blazor
lot: 9
chapitre: 26
numero: "26.06"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 26.06 — Exécuter une recette de sécurité

## Démarche de référence

Matrice : A sur A = succès ; B sur A = 404/403 ; anonyme = 401/403 ou redirection ; HTML rendu encodé ; membre sans rôle admin = refus ; date invalide = échec de validation. Ne considérer les tests comme passés qu’après exécution réelle.

## Vérification attendue

Chaque test comporte la requête, l’identité, le résultat attendu et observé ; les accès transverses sont refusés.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

L’autorisation et la propriété des données doivent être validées côté serveur.

[[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.06 - Exécuter une recette de sécurité|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
