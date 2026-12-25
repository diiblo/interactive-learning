---
type: correction
parcours: blazor
lot: 9
chapitre: 25
numero: "25.01"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 25.01 — Comparer les quatre modes

## Démarche de référence

Static SSR = HTML serveur sans événements Blazor ; Server = état et événements côté serveur via circuit ; WASM = calcul dans le navigateur ; Auto = Server initialement, puis WASM lors de visites suivantes. TimeFlow : Server ; FAQ : Static SSR. Attention à la taille du bundle et au secret client.

## Vérification attendue

Le tableau distingue les quatre modes et indique pourquoi une API protégée reste nécessaire côté WebAssembly.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Le rendu détermine où et quand le composant peut réagir, pas seulement son HTML.

[[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.01 - Comparer les quatre modes|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
