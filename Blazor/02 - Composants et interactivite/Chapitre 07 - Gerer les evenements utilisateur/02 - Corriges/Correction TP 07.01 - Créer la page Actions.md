---
type: corrige
parcours: blazor
chapitre: 7
partie: 2
atelier: 1
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 07.01 : Créer la page Actions

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
@page "/actions"
<PageTitle>Actions — CarnetDev</PageTitle>

<h1>Mes actions</h1>
<p>Page prête à réagir aux événements.</p>
```
Dans `Components/Layout/NavMenu.razor`, **ajoute** cette ligne au menu existant :
```razor
<NavLink href="/actions">Actions</NavLink>
```

## Pourquoi cela fonctionne

Une page est identifiée par `@page`, pas par le nom de son fichier. Le lien est centralisé dans le menu du chapitre 06.

## Recette à exécuter sur ton poste

1. `/actions` s’ouvre directement.
2. Le lien Actions reste accessible depuis les quatre pages de V2.
3. Aucun deuxième menu n’apparaît.

## Erreur fréquente

Ne remplace pas le menu entier par cet exemple ; conserve les liens déjà présents.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/01 - Ateliers/TP 07.01 - Créer la page Actions|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
