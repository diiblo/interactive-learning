---
type: correction
parcours: blazor
lot: 9
chapitre: 25
numero: "25.04"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 25.04 — Diagnostiquer le prérendu

## Démarche de référence

Le prérendu crée potentiellement une instance initiale puis une instance interactive. `OnAfterRender` ne s’exécute pas pendant le prérendu statique. Noter que le nombre d’appels peut varier selon la configuration. Utiliser `PersistentComponentState` si la donnée doit être partagée.

## Vérification attendue

Le journal distingue les phases ; aucune écriture métier n’a été déclenchée deux fois.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Le rendu détermine où et quand le composant peut réagir, pas seulement son HTML.

[[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.04 - Diagnostiquer le prérendu|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
