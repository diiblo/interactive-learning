---
type: correction
parcours: blazor
lot: 9
chapitre: 26
numero: "26.02"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 26.02 — Protéger une API privée

## Démarche de référence

Déclarer l’endpoint sur le serveur ; `app.MapGet(...).RequireAuthorization()` ; lire `ClaimsPrincipal` côté serveur et filtrer `db.TimeEntries.Where(e=>e.OwnerId==userId)`. Éviter tout `OwnerId` reçu depuis le navigateur.

## Vérification attendue

Un utilisateur anonyme est refusé (ou redirigé selon le cookie) et aucun temps n’est exposé.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

L’autorisation et la propriété des données doivent être validées côté serveur.

[[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.02 - Protéger une API privée|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
