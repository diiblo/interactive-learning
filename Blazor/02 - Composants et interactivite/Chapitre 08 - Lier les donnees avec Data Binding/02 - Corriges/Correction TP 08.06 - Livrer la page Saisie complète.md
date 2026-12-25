---
type: corrige
parcours: blazor
chapitre: 8
partie: 2
atelier: 6
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 08.06 : Livrer la page Saisie complète

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<button type="button" @onclick="Effacer">Effacer</button>

@code {
    private void Effacer()
    {
        prenom = "";
        objectif = "";
        minutes = 15;
        termine = false;
        niveau = "Débutant";
        code = "";
        apercu = "Saisis un objectif";
    }
}
```
**Intègre cette méthode** au bloc `@code` existant, sans recopier une seconde fois les champs. Pour la page de référence complète, consulter `90 - Ressources/Fichiers-exemples/Lot-03/Saisie.razor`.

## Pourquoi cela fonctionne

Un bouton peut modifier directement l’état ; lors du rendu suivant, `@bind` reflète les valeurs remises à zéro.

## Recette à exécuter sur ton poste

1. Tous les champs sont remis à leur valeur par défaut.
2. `dotnet build` a été tenté et sa sortie notée.
3. Les pages Actions et Lecture fonctionnent toujours.
4. Un commit conserve l’état du projet si Git est configuré.

## Erreur fréquente

N’écrase pas ta progression en copiant le fichier de référence avant d’avoir identifié les erreurs.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/01 - Ateliers/TP 08.06 - Livrer la page Saisie complète|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
