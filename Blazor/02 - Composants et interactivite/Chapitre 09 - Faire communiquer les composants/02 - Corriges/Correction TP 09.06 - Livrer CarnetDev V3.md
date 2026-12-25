---
type: corrige
parcours: blazor
chapitre: 9
partie: 2
atelier: 6
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 09.06 : Livrer CarnetDev V3

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<button type="button" @onclick="Ajouter">Ajouter</button>
<p>@objectifs.Count objectif(s), @objectifs.Count(o => o.Termine) terminé(s).</p>
@code {
    private int prochainId = 3;
    private void Ajouter()
    {
        var titre = nouveauTitre.Trim();
        if (titre.Length == 0) return;
        objectifs.Add(new Objectif(prochainId++, titre));
        nouveauTitre = "";
    }
}
```
**Ajoute** ces membres aux champs du TP précédent et compare l’ensemble au fichier de référence `Lot-03/Objectifs.razor`. Effectue `dotnet build` puis, si Git est configuré, `git commit -am "feat: carnetdev-v3-composants"` après avoir ajouté les nouveaux fichiers avec `git add .`.

## Pourquoi cela fonctionne

Le parent décide de l’ajout, de la suppression éventuelle et du statut. Le binding et les callbacks des enfants ne servent qu’à transmettre les intentions.

## Recette à exécuter sur ton poste

1. La liste contient un nouvel item après une saisie non vide.
2. L’ajout vide la zone de saisie.
3. Un ajout vide n’augmente pas le compteur.
4. Le dernier objectif peut être marqué terminé.
5. Les anciennes routes fonctionnent encore.

## Erreur fréquente

L’état n’est pas persistant après actualisation : ce n’est pas encore une application connectée à une base de données.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/01 - Ateliers/TP 09.06 - Livrer CarnetDev V3|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
