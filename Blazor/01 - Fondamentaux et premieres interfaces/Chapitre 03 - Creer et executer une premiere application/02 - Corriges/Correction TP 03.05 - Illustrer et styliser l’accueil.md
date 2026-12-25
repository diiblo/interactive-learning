---
type: corrige
parcours: blazor
chapitre: 3
atelier: 5
tags: [blazor, corrige]
---

# Corrigé — TP 03.05 : Illustrer et styliser l’accueil

> **Méthode :** compare d’abord ton raisonnement ou ton résultat à cette solution. Il existe parfois plusieurs réponses valides.

## Résultat attendu

Le fichier SVG est public et se résout par `/images/carnetdev.svg`. Le fichier `Home.razor.css` contient des styles associés au composant `Home`.

## Exemple de commande / code

```html
<img src="/images/carnetdev.svg"
     alt="Carnet ouvert symbolisant l’apprentissage" width="120" />
```
```css
.intro-carnetdev {
    max-width: 45rem;
    padding: 1.5rem;
    border-radius: 0.75rem;
    background: #f3f6ff;
}
.intro-carnetdev a { margin-right: 1rem; }
```

## Contrôle point par point

1. **Vérifie :** Le SVG est visible.

2. **Vérifie :** Le texte alternatif existe.

3. **Vérifie :** Le style est limité à la page d’accueil.

## Si ton résultat diffère

- L’URL de l’image n’inclut pas `wwwroot`.

- Un fichier `.razor.css` ne remplace pas les règles CSS globales.

## Bilan

Explique en une phrase **pourquoi** la solution fonctionne. Si tu n’es pas capable de la justifier, refais l’atelier sans regarder.

[[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/01 - Ateliers/TP 03.05 - Illustrer et styliser l’accueil|Revenir à l’atelier]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
