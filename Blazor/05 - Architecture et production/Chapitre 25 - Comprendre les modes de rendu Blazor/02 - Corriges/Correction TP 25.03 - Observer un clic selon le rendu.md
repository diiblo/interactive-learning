---
type: correction
parcours: blazor
lot: 9
chapitre: 25
numero: "25.03"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 25.03 — Observer un clic selon le rendu

## Démarche de référence

N’ajoute pas `@rendermode` à la page statique **et veille à ce que `Routes` ne soit pas globalement interactif**. Comparer avec Interactive Server. `@onclick` seul ne garantit pas l’interactivité.

## Vérification attendue

En statique, le bouton Blazor ne change pas le compteur ; en Server, il l’incrémente après connexion.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Le rendu détermine où et quand le composant peut réagir, pas seulement son HTML.

[[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.03 - Observer un clic selon le rendu|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
