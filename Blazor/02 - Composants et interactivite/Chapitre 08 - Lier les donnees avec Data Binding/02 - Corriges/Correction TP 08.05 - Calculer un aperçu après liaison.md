---
type: corrige
parcours: blazor
chapitre: 8
partie: 2
atelier: 5
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 08.05 : Calculer un aperçu après liaison

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<label for="objectif-08">Objectif</label>
<input id="objectif-08" @bind="objectif" @bind:event="oninput"
       @bind:after="MettreAJourApercu" />
<p>@apercu</p>

<label for="code-08">Code (8 caractères max.)</label>
<input id="code-08" @bind:get="codeCourt" @bind:set="LimiterCode"
       @bind:event="oninput" />
<p>Code : @codeCourt</p>

@code {
    private string objectif = "";
    private string apercu = "Saisis un objectif";
    private string codeCourt = "";
    private void MettreAJourApercu() => apercu =
        string.IsNullOrWhiteSpace(objectif) ? "Saisis un objectif" : objectif.Trim();
    private void LimiterCode(string valeur) => codeCourt = valeur.Length > 8 ? valeur[..8] : valeur;
}
```

## Pourquoi cela fonctionne

Le premier traitement intervient après la liaison ; le second reçoit la valeur avant son affectation définitive. Ces deux techniques ne sont pas interchangeables.

## Recette à exécuter sur ton poste

1. L’aperçu reflète les modifications.
2. Un objectif vide déclenche le message prévu.
3. Le code ne dépasse pas 8 caractères.

## Erreur fréquente

Ne confonds pas ces limites d’interface avec une validation des données fiable.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/01 - Ateliers/TP 08.05 - Calculer un aperçu après liaison|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
