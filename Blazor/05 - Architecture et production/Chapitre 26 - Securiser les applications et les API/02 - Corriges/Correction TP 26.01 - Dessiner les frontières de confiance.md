---
type: correction
parcours: blazor
lot: 9
chapitre: 26
numero: "26.01"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 26.01 — Dessiner les frontières de confiance

## Démarche de référence

Exemple : URL `/entries/123` fournie par le client → filtre par `OwnerId`; HTML saisi → encodage Razor; cookie → authentification et anti-CSRF; secret DB → serveur seulement; fichier → nom généré et limites.

## Vérification attendue

Au moins cinq menaces sont documentées, chacune avec une protection serveur identifiable.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

L’autorisation et la propriété des données doivent être validées côté serveur.

[[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.01 - Dessiner les frontières de confiance|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
