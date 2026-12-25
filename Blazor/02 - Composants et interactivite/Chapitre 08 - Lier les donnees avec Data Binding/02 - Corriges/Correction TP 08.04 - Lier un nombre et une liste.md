---
type: corrige
parcours: blazor
chapitre: 8
partie: 2
atelier: 4
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 08.04 : Lier un nombre et une liste

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<label for="minutes-08">Minutes</label>
<input id="minutes-08" type="number" min="0" @bind="minutes" />
<label for="niveau-08">Niveau</label>
<select id="niveau-08" @bind="niveau">
    <option value="Débutant">Débutant</option>
    <option value="Intermédiaire">Intermédiaire</option>
</select>
<p>@minutes minute(s) — @niveau</p>

@code {
    private int minutes = 15;
    private string niveau = "Débutant";
}
```

## Pourquoi cela fonctionne

Blazor convertit la valeur du champ numérique en type C#. Cette première approche suppose un entier valide ; le chapitre 12 traitera les messages de validation métier.

## Recette à exécuter sur ton poste

1. 20 minutes et Intermédiaire sont affichés.
2. Le select propose les deux valeurs.
3. La valeur initiale 15 s’affiche au départ.

## Erreur fréquente

`min="0"` ne remplace pas une règle de validation côté serveur.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/01 - Ateliers/TP 08.04 - Lier un nombre et une liste|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
