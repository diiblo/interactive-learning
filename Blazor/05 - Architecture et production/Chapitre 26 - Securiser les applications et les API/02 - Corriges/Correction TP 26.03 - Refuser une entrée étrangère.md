---
type: correction
parcours: blazor
lot: 9
chapitre: 26
numero: "26.03"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 26.03 — Refuser une entrée étrangère

## Démarche de référence

Chercher `db.TimeEntries.SingleOrDefaultAsync(e => e.Id == id && e.OwnerId == userId)` ; si nul `NotFound`. Ne pas chercher par ID puis afficher avant la vérification. Même règle pour modification, suppression et export.

## Vérification attendue

A obtient sa ligne, B reçoit 404 (ou 403 selon contrat).

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

L’autorisation et la propriété des données doivent être validées côté serveur.

[[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.03 - Refuser une entrée étrangère|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
