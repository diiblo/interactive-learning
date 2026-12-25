# TP 04 — Persister les tâches

> **Chapitre 12 · Atelier 4/6 · 25 à 65 min · Travail individuel**

## Mission

Charger et sauver les tâches avec des erreurs gérées.

## Préparation

1. Relire [[02 - Navigateur et DOM/12 - Application interactive/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP04-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP04-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Charger les tâches au démarrage depuis `js-lot04-taches`.
2. Écarter les objets invalides.
3. Sauvegarder après ajout et suppression.
4. Signaler une erreur d’écriture au lieu d’affirmer que la sauvegarde a réussi.

## Critères d'acceptation

- [ ] Les données valides survivent au rechargement.
- [ ] Un JSON invalide ne casse pas la page.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Commence par l’état JavaScript et une seule fonction de rendu ; conserve les identifiants.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/12 - Application interactive/Corriges/Corrige 04 - Persister les tâches|voir le corrigé]].
