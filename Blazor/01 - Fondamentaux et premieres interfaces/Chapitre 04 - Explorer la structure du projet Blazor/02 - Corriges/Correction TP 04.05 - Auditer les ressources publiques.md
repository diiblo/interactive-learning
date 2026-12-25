---
type: corrige
parcours: blazor
chapitre: 4
partie: 1
atelier: 5
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 04.05 : Auditer les ressources publiques

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

Le fichier est rangé dans `wwwroot/images` et demandé par `/images/carnetdev.svg`. Si l’URL renvoie 404, contrôle d’abord le nom du fichier et la casse. Une image décorative et une image informative ne réclament pas le même texte alternatif.

## Vérifications à effectuer

1. L’URL de l’image est accessible.

2. Le `src` n’inclut pas `wwwroot`.

3. Le texte alternatif est pertinent.

## Point à retenir

Ne stocke jamais de mots de passe dans `wwwroot`.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 04 - Explorer la structure du projet Blazor/01 - Ateliers/TP 04.05 - Auditer les ressources publiques|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 04 - Explorer la structure du projet Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
