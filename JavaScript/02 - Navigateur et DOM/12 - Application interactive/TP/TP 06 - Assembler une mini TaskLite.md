# TP 06 — Assembler une mini TaskLite

> **Chapitre 12 · Atelier 6/6 · 25 à 65 min · Travail individuel**

## Mission

Réunir CRUD, filtres, recherche, état et persistance dans un seul TP.

## Préparation

1. Relire [[02 - Navigateur et DOM/12 - Application interactive/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP06-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP06-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Ajouter une tâche validée (3 à 80 caractères).
2. Basculer et supprimer par identifiant ; filtre toutes/actives/terminées.
3. Sauvegarder les modifications et recharger proprement.
4. Afficher les statistiques, les messages et le cas où la liste est vide.

## Critères d'acceptation

- [ ] Les opérations fonctionnent après application d’un filtre.
- [ ] Un rechargement conserve les tâches.
- [ ] Le texte utilisateur est rendu de manière sûre.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Commence par l’état JavaScript et une seule fonction de rendu ; conserve les identifiants.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/12 - Application interactive/Corriges/Corrige 06 - Assembler une mini TaskLite|voir le corrigé]].
