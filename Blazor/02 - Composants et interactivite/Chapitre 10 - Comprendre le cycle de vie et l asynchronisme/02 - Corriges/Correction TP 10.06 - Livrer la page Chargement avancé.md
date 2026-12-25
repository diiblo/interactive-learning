---
type: corrige
parcours: blazor
chapitre: 10
partie: 2
atelier: 6
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 10.06 : Livrer la page Chargement avancé

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

Référence complète : `90 - Ressources/Fichiers-exemples/Lot-04/ChargementAvance.razor`.
Extrait déterminant :
```razor
<button disabled="@busy" @onclick="RelancerAsync">Relancer</button>
@if (busy) { <p role="status">Chargement…</p> }
else if (erreur is not null) { <p role="alert">@erreur</p> }
else { <p>@resultat</p> }
```

## Explication

Les états mutuellement exclusifs évitent les affichages contradictoires.

## Cas de vérification

- Le bouton est désactivé pendant la tâche.
- Succès, échec et départ de page ne provoquent pas d’état bloqué.

**Attention :** Ne réemploie pas une source d’annulation déjà annulée pour une nouvelle opération.

---

[[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.06 - Livrer la page Chargement avancé|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
