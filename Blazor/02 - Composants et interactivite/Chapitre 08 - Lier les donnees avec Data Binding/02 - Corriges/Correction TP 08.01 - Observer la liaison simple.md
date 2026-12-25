---
type: corrige
parcours: blazor
chapitre: 8
partie: 2
atelier: 1
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 08.01 : Observer la liaison simple

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
@page "/saisie"
<PageTitle>Saisie — CarnetDev</PageTitle>

<h1>Ma saisie</h1>
<label for="prenom-08">Prénom</label>
<input id="prenom-08" @bind="prenom" />
<p>Bonjour @prenom</p>

@code { private string prenom = ""; }
```
Dans `NavMenu.razor`, ajoute `<NavLink href="/saisie">Saisie</NavLink>`.

## Pourquoi cela fonctionne

La première liaison bidirectionnelle fait correspondre le champ au modèle C#. En HTML, `@bind` emploie `onchange` par défaut.

## Recette à exécuter sur ton poste

1. `/saisie` répond directement.
2. Le texte s’actualise après confirmation/perte de focus.
3. Le lien n’a pas remplacé les routes précédentes.

## Erreur fréquente

Évite de recréer un projet « pour le chapitre 08 ».

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/01 - Ateliers/TP 08.01 - Observer la liaison simple|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
