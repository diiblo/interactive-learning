---
type: corrige
parcours: blazor
chapitre: 7
partie: 2
atelier: 2
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 07.02 : Réagir au clic et réinitialiser

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<p>Nombre de clics : @clics</p>
<button type="button" @onclick="Incrementer">+1</button>
<button type="button" @onclick="Reinitialiser">Réinitialiser</button>

@code {
    private int clics = 0;
    private void Incrementer() => clics++;
    private void Reinitialiser() => clics = 0;
}
```

## Pourquoi cela fonctionne

Blazor appelle la méthode lors du clic et redessine le composant après le gestionnaire. Tu ne dois pas appeler `StateHasChanged()` manuellement.

## Recette à exécuter sur ton poste

1. Quatre clics produisent 4.
2. La remise à zéro affiche 0.
3. `dotnet build` ne signale pas d’erreur de syntaxe.

## Erreur fréquente

Si le compteur ne réagit jamais, inspecte le mode de rendu interactif.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/01 - Ateliers/TP 07.02 - Réagir au clic et réinitialiser|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
