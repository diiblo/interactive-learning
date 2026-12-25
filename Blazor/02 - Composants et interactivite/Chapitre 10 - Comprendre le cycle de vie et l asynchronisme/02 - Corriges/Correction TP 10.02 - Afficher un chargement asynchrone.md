---
type: corrige
parcours: blazor
chapitre: 10
partie: 2
atelier: 2
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 10.02 : Afficher un chargement asynchrone

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
@page "/chargement"
@if (chargement) { <p>Chargement…</p> }
else { <p>Objectifs disponibles</p> }
@code {
    private bool chargement = true;
    protected override async Task OnInitializedAsync()
    {
        await Task.Delay(800);
        chargement = false;
    }
}
```

## Explication

Le booléen pilote l’affichage ; `await` ne bloque pas un thread en attendant.

## Cas de vérification

- Le texte final apparaît après la tâche.
- Aucun `Thread.Sleep` ne bloque le serveur.

**Attention :** Avec le prérendu, l’état intermédiaire peut être masqué : explique pourquoi.

---

[[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.02 - Afficher un chargement asynchrone|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
