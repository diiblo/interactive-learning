---
type: corrige
parcours: blazor
chapitre: 9
partie: 2
atelier: 4
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 09.04 : Piloter une liste depuis le parent

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<ul>
@foreach (var objectif in objectifs)
{
    <ObjectifLigne @key="objectif.Id" Id="@objectif.Id"
                  Titre="@objectif.Titre" Termine="@objectif.Termine"
                  OnToggle="Basculer" />
}
</ul>
@code {
    private sealed class Objectif(int id, string titre)
    {
        public int Id { get; } = id;
        public string Titre { get; } = titre;
        public bool Termine { get; set; }
    }
    private readonly List<Objectif> objectifs = [new(1, "Lire"), new(2, "Coder")];
    private void Basculer(int id)
    {
        var ligne = objectifs.FirstOrDefault(o => o.Id == id);
        if (ligne is not null) ligne.Termine = !ligne.Termine;
    }
}
```

## Pourquoi cela fonctionne

Le parent conserve une liste unique. L’identifiant est stable pour chaque ligne, y compris lorsqu’on ajoutera des éléments plus tard.

## Recette à exécuter sur ton poste

1. Seule la ligne visée change.
2. Un second clic inverse son état.
3. Les deux éléments ont des Id distincts.

## Erreur fréquente

Supprime le code provisoire `lectureTerminee` du TP précédent si tu as basculé sur la liste.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/01 - Ateliers/TP 09.04 - Piloter une liste depuis le parent|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
