# TP 05 — Créer des liens et boutons accessibles

**Chapitre 06 · Niveau : Approfondissement · Mode : apprentissage par la pratique**

## Compétence visée

Choisir le bon élément et rendre le focus clavier visible.

## Mission

Crée un composant `ContactLink` recevant `email` et `label`. Il rend un vrai lien `mailto:`. Ajoute dans la page un lien interne vers `#projets`, dont la cible est une section dotée de `id="projets"`. Applique une règle `:focus-visible` pour les liens ; teste Tab puis Entrée.

## Point de départ et contraintes

Le chapitre 07 traitera les boutons qui déclenchent des événements. Ne crée pas de faux bouton avec un `<div onClick>`.

## Travail à réaliser

1. Lis le contexte et repère les fichiers concernés.
2. Écris ta solution sans regarder le corrigé.
3. Exécute le projet avec `npm run dev` et observe le résultat.
4. Compare le résultat aux critères de réussite et corrige ton code.

## Critères de réussite

- [ ] Le lien interne va vers la section Projets.
- [ ] Le mailto utilise l’adresse fournie.
- [ ] Le focus reste clairement visible au clavier.

## Indice (à lire seulement si bloqué)

Un `<a href>` suffit pour naviguer ; `button` n’est pas un substitut pour un lien.

## Avant d'ouvrir la correction

- [ ] J'ai écrit ma propre solution.
- [ ] J'ai testé mon code et répondu aux critères.
- [ ] Je peux expliquer ce que j'ai compris.

**Corrigé :** [[01 - Fondamentaux/06 - Styles et composition/Corriges/Corrige 05 - Créer des liens et boutons accessibles|ouvrir après avoir essayé]] · **Parcours :** [[01 - Fondamentaux/06 - Styles et composition/00 - Parcours|retour]]
