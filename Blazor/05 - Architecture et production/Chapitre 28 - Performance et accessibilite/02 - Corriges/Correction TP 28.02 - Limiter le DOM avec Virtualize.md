---
type: correction
parcours: blazor
lot: 10
chapitre: 28
numero: "28.02"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 28.02 — Limiter le DOM avec Virtualize

## Démarche et solution de référence

Utiliser :
```razor
<div style="height:320px;overflow-y:auto">
    <Virtualize Items="entries" Context="entry" ItemSize="44">
        <div style="height:44px" @key="entry.Id">@entry.Name</div>
    </Virtualize>
</div>
```
Importer `Microsoft.AspNetCore.Components.Web.Virtualization`. Un contenu de hauteur variable exige une autre stratégie de mesure. **Limite :** la liste reste entièrement chargée en mémoire, seul le rendu est virtualisé. Compare les mesures locales au TP 28.01.

## Critère de validation

Les 2 000 entrées restent accessibles en défilant et le DOM n’en affiche qu’une fraction ; un tableau avant/après est fourni.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/01 - Ateliers/TP 28.02 - Limiter le DOM avec Virtualize|Retour au TP]] · [[05 - Architecture et production/Chapitre 28 - Performance et accessibilite/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
