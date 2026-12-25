---
type: corrige
parcours: blazor
chapitre: 7
partie: 2
atelier: 3
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 07.03 : Transmettre un argument par lambda

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<button type="button" @onclick='() => Selectionner("Lecture")'>Lecture</button>
<button type="button" @onclick='() => Selectionner("Exercices")'>Exercices</button>
<p>Section : @sectionChoisie</p>

@code {
    private string sectionChoisie = "Aucune";
    private void Selectionner(string valeur) => sectionChoisie = valeur;
}
```

## Pourquoi cela fonctionne

Une lambda retarde l’appel de la méthode jusqu’à l’événement. Ajoute les deux membres au `@code` déjà créé au TP 07.02.

## Recette à exécuter sur ton poste

1. Chaque bouton affiche la bonne section.
2. Le compteur précédent fonctionne toujours.
3. Aucune variable `sectionChoisie` en double.

## Erreur fréquente

Dans la page réelle, fusionne les membres dans le bloc `@code` existant.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/01 - Ateliers/TP 07.03 - Transmettre un argument par lambda|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
