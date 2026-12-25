---
type: corrige
parcours: blazor
chapitre: 7
partie: 2
atelier: 6
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 07.06 : Simuler un chargement asynchrone

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<button type="button" disabled="@chargement" @onclick="ChargerAsync">
    @(chargement ? "Chargement…" : "Charger")
</button>
<p role="status">@statut</p>

@code {
    private bool chargement;
    private string statut = "Prêt";
    private async Task ChargerAsync()
    {
        if (chargement) return;
        chargement = true;
        statut = "Chargement…";
        try
        {
            await Task.Delay(800);
            statut = "Chargement terminé (simulation).";
        }
        finally { chargement = false; }
    }
}
```
Puis : `dotnet build` et `git add . && git commit -m "feat: carnetdev-actions"` (si Git est configuré).

## Pourquoi cela fonctionne

La simulation ne contacte aucun serveur externe. L’état de chargement est local à la page ; `try/finally` restaure l’interface même en cas de problème.

## Recette à exécuter sur ton poste

1. Le bouton est désactivé durant le délai.
2. Le bouton redevient actif.
3. Les cinq fonctions précédentes continuent de fonctionner.
4. Le résultat de `dotnet build` est consigné.

## Erreur fréquente

Ne remplace pas `Task.Delay` par `Thread.Sleep` dans un gestionnaire d’interface.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/01 - Ateliers/TP 07.06 - Simuler un chargement asynchrone|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
