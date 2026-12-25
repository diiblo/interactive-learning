---
type: corrige
parcours: blazor
chapitre: 7
partie: 2
atelier: 5
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 07.05 : Réagir à la touche Entrée

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<label for="recherche-07">Rechercher</label>
<input id="recherche-07" value="@terme"
       @oninput="e => terme = e.Value?.ToString() ?? string.Empty"
       @onkeydown="GererTouche" />
<p role="status">@resultatRecherche</p>

@code {
    private string terme = "";
    private string resultatRecherche = "Aucune recherche";
    private void GererTouche(KeyboardEventArgs e)
    {
        if (e.Key != "Enter") return;
        resultatRecherche = string.IsNullOrWhiteSpace(terme)
            ? "Saisis un terme."
            : $"Recherche demandée : {terme.Trim()}";
    }
}
```

## Pourquoi cela fonctionne

L’événement du clavier ne signifie pas que la chaîne est automatiquement à jour : `@oninput` effectue ici cette mise à jour. Fusionne les membres avec ton `@code` courant.

## Recette à exécuter sur ton poste

1. Une touche normale ne lance pas de recherche.
2. Entrée avec champ vide affiche une aide.
3. Entrée avec « blazor » affiche le texte attendu.

## Erreur fréquente

N’ajoute pas une seconde liaison `@bind:event` au même champ : ce sera l’objet du chapitre 08.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/01 - Ateliers/TP 07.05 - Réagir à la touche Entrée|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
