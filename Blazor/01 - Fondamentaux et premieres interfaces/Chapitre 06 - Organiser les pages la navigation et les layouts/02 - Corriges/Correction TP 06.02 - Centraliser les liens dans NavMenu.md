---
type: corrige
parcours: blazor
chapitre: 6
partie: 1
atelier: 2
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 06.02 : Centraliser les liens dans NavMenu

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

```razor
<nav aria-label="Navigation principale de CarnetDev">
  <NavLink href="/" Match="NavLinkMatch.All">Accueil</NavLink>
  <NavLink href="/a-propos">À propos</NavLink>
  <NavLink href="/parcours">Mon parcours</NavLink>
</nav>
```
Le menu appartient au layout commun ; il ne faut pas le recopier sur les pages.

## Vérifications à effectuer

1. Menu présent sur les trois pages.

2. Pas de doublon sur l’accueil.

3. Aucun lien ne pointe vers une route absente.

## Point à retenir

Un lien `NavLink` n’invente pas une page : `@page` doit exister.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/01 - Ateliers/TP 06.02 - Centraliser les liens dans NavMenu|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
