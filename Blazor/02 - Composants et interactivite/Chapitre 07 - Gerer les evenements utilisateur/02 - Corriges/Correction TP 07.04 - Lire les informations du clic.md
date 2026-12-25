---
type: corrige
parcours: blazor
chapitre: 7
partie: 2
atelier: 4
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 07.04 : Lire les informations du clic

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
@using Microsoft.AspNetCore.Components.Web
<button type="button" @onclick="LireClic">Localiser le clic</button>
<p>@position</p>

@code {
    private string position = "Aucun clic";
    private void LireClic(MouseEventArgs e) =>
        position = $"x={e.ClientX}; y={e.ClientY}";
}
```

## Pourquoi cela fonctionne

Les valeurs ClientX/ClientY décrivent la fenêtre du navigateur, et non la position dans le bouton. Ici elles servent uniquement à observer l’événement.

## Recette à exécuter sur ton poste

1. Les coordonnées changent lorsque le pointeur change.
2. Le message initial disparaît au premier clic.
3. Le gestionnaire accepte bien MouseEventArgs.

## Erreur fréquente

Ne transforme pas ces valeurs en position absolue dans la page sans tenir compte du défilement.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/01 - Ateliers/TP 07.04 - Lire les informations du clic|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
