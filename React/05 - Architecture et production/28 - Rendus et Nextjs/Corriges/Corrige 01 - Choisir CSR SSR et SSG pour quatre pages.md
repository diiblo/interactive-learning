# Corrigé 01 — Choisir CSR SSR et SSG pour quatre pages

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Tu dois choisir un mode de rendu pour un portfolio public, un tableau de bord privé, un article stable et un panneau d administration. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

| Page | Stratégie initiale | Pourquoi |
|---|---|---|
| Portfolio | SSG | contenu public et peu modifié |
| Tableau de bord privé | CSR ou SSR + composants clients | dépend de la session et de l’usage |
| Article public | SSG | contenu stable et indexable |
| Administration | CSR, SSR facultatif | beaucoup d’interactions et des données privées |

RSC sert à placer du travail **dans les composants serveur**, sans déterminer seul toute la stratégie de rendu. Le serveur vérifie l’identité et l’accès sur chaque requête métier.

## Recette

Présente tes quatre décisions et demande à une autre personne de contester l’un des choix.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/28 - Rendus et Nextjs/TP/TP 01 - Choisir CSR SSR et SSG pour quatre pages|Revenir à l'énoncé]] · [[05 - Architecture et production/28 - Rendus et Nextjs/00 - Parcours|Retour au chapitre]]
