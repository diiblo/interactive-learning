---
type: corrige
parcours: blazor
chapitre: 8
partie: 2
atelier: 3
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 08.03 : Lier une case à cocher

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<label for="termine-08">
    <input id="termine-08" type="checkbox" @bind="termine" />
    Objectif terminé
</label>
<p>État : @(termine ? "Terminé" : "À faire")</p>

@code { private bool termine = false; }
```

## Pourquoi cela fonctionne

Le navigateur notifie un booléen cohérent avec une case cochée ou non. Ajoute seulement le champ au `@code` existant.

## Recette à exécuter sur ton poste

1. Case vide : « À faire ».
2. Case cochée : « Terminé ».
3. Retour en arrière : « À faire ».

## Erreur fréquente

Ne représente pas un booléen par les chaînes `"true"` et `"false"` dans le modèle.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/01 - Ateliers/TP 08.03 - Lier une case à cocher|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
