---
type: correction
parcours: blazor
lot: 9
chapitre: 25
numero: "25.06"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 25.06 — Justifier le rendu de TimeFlow

## Démarche de référence

Choisir Interactive Server pour l’accès EF Core serveur et l’état authentifié. Alternatives : SSR statique pour pages informatives ; WebAssembly pour une UI plus autonome mais nécessitant API. Tester coupure/reconnexion, autorisation, rafraîchissement, double chargement au prérendu.

## Vérification attendue

L’ADR contient une décision explicite, ses compromis et trois scénarios de test reproductibles.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Le rendu détermine où et quand le composant peut réagir, pas seulement son HTML.

[[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.06 - Justifier le rendu de TimeFlow|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
