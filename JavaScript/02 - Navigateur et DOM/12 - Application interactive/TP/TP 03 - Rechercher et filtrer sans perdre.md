# TP 03 — Rechercher et filtrer sans perdre

> **Chapitre 12 · Atelier 3/6 · 25 à 65 min · Travail individuel**

## Mission

Appliquer un filtre d’état à une collection persistante.

## Préparation

1. Relire [[02 - Navigateur et DOM/12 - Application interactive/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP03-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP03-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Ajouter une recherche textuelle insensible à la casse.
2. Filtrer avec `toutes`, `actives`, `faites`.
3. Basculer le statut d’une tâche par son `id`.
4. Garder les tâches sources identiques pendant la recherche.

## Critères d'acceptation

- [ ] Recherche et filtre peuvent se cumuler.
- [ ] Le statut reste correct après modification du filtre.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Commence par l’état JavaScript et une seule fonction de rendu ; conserve les identifiants.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/12 - Application interactive/Corriges/Corrige 03 - Rechercher et filtrer sans perdre|voir le corrigé]].
