---
type: corrige
parcours: blazor
chapitre: 14
partie: 3
lot: 5
atelier: 3
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 14.03 : Filtrer et gerer les listes vides

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Ajoute le filtre dans les propriétés de la grille :
```razor
<RadzenDataGrid TItem="RessourceDev" Data="@items"
                AllowFiltering="true" AllowSorting="true"
                AllowPaging="true" PageSize="2">
    <!-- colonnes inchangées -->
</RadzenDataGrid>
```

Jeu de données des TP précédents : catégorie `Blazor` pour les lignes Razor, Formulaires et Layout. Vérifie le filtre dans le navigateur plutôt que de déduire le résultat uniquement du code.

## Pourquoi cela fonctionne

Le filtre applique une condition de visibilité aux lignes de la grille.

## Vérification personnelle

- Trois ressources Blazor apparaissent dans le jeu proposé.
- Un filtre sans résultat ne déclenche pas d’exception.
- Le retour au jeu complet fonctionne.

**Test complémentaire :** Vider toute la liste puis vérifier que la page ne plante pas.

---

[[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.03 - Filtrer et gerer les listes vides|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
