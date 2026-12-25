---
type: corrige
parcours: blazor
chapitre: 14
partie: 3
lot: 5
atelier: 2
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 14.02 : Activer le tri et la pagination

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Modifie uniquement l'ouverture de la grille :
```razor
<RadzenDataGrid TItem="RessourceDev" Data="@items"
                AllowSorting="true"
                AllowPaging="true" PageSize="2">
    <!-- garder les colonnes du TP 14.01 -->
</RadzenDataGrid>
```

Teste 4 éléments : 2 pages de 2 lignes chacune. Cette pagination est **locale**.

## Pourquoi cela fonctionne

Radzen gère la projection des lignes en fonction des options de grille.

## Vérification personnelle

- Deux lignes affichées par page.
- La seconde page est accessible.
- La colonne Titre se trie sans modifier la liste source manuellement.

**Test complémentaire :** Avec une seule ligne, la pagination ne doit pas faire croire à une seconde page.

---

[[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/01 - Ateliers/TP 14.02 - Activer le tri et la pagination|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
