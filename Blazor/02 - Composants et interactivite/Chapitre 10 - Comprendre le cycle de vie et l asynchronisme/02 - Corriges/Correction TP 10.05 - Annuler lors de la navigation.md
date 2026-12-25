---
type: corrige
parcours: blazor
chapitre: 10
partie: 2
atelier: 5
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 10.05 : Annuler lors de la navigation

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
@page "/annulation"
@implements IDisposable
<button @onclick="Executer">Lancer (5 s)</button>
<p>@etat</p>
@code {
 private readonly CancellationTokenSource cts = new();
 private string etat = "Prêt";
 private async Task Executer()
 {
   etat = "En cours";
   try { await Task.Delay(5000, cts.Token); etat = "Terminé"; }
   catch (OperationCanceledException) { /* attendu à la navigation */ }
 }
 public void Dispose() { cts.Cancel(); cts.Dispose(); }
}
```

## Explication

Le composant libère les ressources qu’il a créées. L’attente est annulée lors de la destruction de l’instance.

## Cas de vérification

- La navigation interrompt la tâche simulée.
- Aucune exception non gérée ne remonte pour l’annulation normale.

**Attention :** Les tokens sont coopératifs : seule une opération qui respecte le token peut être annulée.

---

[[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.05 - Annuler lors de la navigation|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
