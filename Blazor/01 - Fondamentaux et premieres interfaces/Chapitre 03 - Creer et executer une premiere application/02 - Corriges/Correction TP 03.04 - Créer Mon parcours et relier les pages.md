---
type: corrige
parcours: blazor
chapitre: 3
atelier: 4
tags: [blazor, corrige]
---

# Corrigé — TP 03.04 : Créer Mon parcours et relier les pages

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

Créer une page avec `@page "/parcours"` et utiliser des liens HTML `href` suffit pour cet exercice. Le layout commun et le composant `NavLink` seront étudiés au chapitre 06.

## Exemple de commande / code

```razor
@page "/parcours"
<PageTitle>Mon parcours — CarnetDev</PageTitle>

<h1>Mon parcours</h1>
<ol>
    <li>Comprendre Blazor</li>
    <li>Installer mon environnement</li>
    <li>Créer ma première application</li>
</ol>
<a href="/">Accueil</a>
```
```html
<nav aria-label="Liens du laboratoire">
    <a href="/a-propos">À propos</a>
    <a href="/parcours">Mon parcours</a>
</nav>
```

## Contrôle point par point

1. **Vérifie :** Les routes `/`, `/a-propos` et `/parcours` répondent.

2. **Vérifie :** La liste contient exactement trois chapitres.

3. **Vérifie :** Aucun lien ne mène vers une page absente.

## Si ton résultat diffère

- Les URL et les noms de fichiers n’ont pas nécessairement la même orthographe.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/01 - Ateliers/TP 03.04 - Créer Mon parcours et relier les pages|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
