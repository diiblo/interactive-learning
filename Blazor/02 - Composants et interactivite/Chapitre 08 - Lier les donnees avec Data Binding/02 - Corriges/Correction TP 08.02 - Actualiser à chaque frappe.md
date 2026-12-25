---
type: corrige
parcours: blazor
chapitre: 8
partie: 2
atelier: 2
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 08.02 : Actualiser à chaque frappe

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<label for="prenom-08">Prénom</label>
<input id="prenom-08" @bind="prenom" @bind:event="oninput" />
<p>Bonjour @prenom</p>
```

## Pourquoi cela fonctionne

Chaque événement input fournit une nouvelle valeur et déclenche un rendu. La source de vérité reste le champ `prenom` côté composant.

## Recette à exécuter sur ton poste

1. Chaque frappe modifie le paragraphe.
2. Le champ est encore utilisable au clavier.
3. Aucun `@oninput` supplémentaire sur le même champ.

## Erreur fréquente

Évite de doubler `@oninput` sur un input déjà lié par `@bind:event="oninput"`.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/01 - Ateliers/TP 08.02 - Actualiser à chaque frappe|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
