---
type: corrige
parcours: blazor
chapitre: 10
partie: 2
atelier: 4
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 10.04 : Gérer une erreur réseau simulée

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
<button @onclick="Charger" disabled="@charge">Charger</button>
<label><input type="checkbox" @bind="doitEchouer" /> Simuler une erreur</label>
<p role="status">@message</p>
@code {
 private bool charge, doitEchouer;
 private string message = "";
 private async Task Charger()
 {
     charge = true; message = "Chargement...";
     try {
        await Task.Delay(300);
        if (doitEchouer) throw new InvalidOperationException("Simulation");
        message = "Chargement réussi";
     }
     catch (InvalidOperationException) { message = "Chargement impossible"; }
     finally { charge = false; }
 }
}
```

## Explication

Le `finally` est toujours exécuté ; l’utilisateur peut relancer un chargement.

## Cas de vérification

- L’état erreur est visible après un échec.
- Le bouton peut être réutilisé ensuite.

**Attention :** N’expose jamais la trace technique complète à un utilisateur en production.

---

[[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.04 - Gérer une erreur réseau simulée|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
